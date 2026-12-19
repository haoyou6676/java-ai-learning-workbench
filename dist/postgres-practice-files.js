export const postgresFiles={
'schema.sql':String.raw`SET client_encoding='UTF8';
-- Run only in a new empty database owned by an ordinary non-superuser classroom role.
CREATE TABLE xk_learners(id integer PRIMARY KEY,name text NOT NULL,database_role name UNIQUE NOT NULL);
CREATE TABLE xk_courses(id integer PRIMARY KEY,title text NOT NULL);
CREATE TABLE xk_enrollments(learner_id integer REFERENCES xk_learners(id),course_id integer REFERENCES xk_courses(id),PRIMARY KEY(learner_id,course_id));
CREATE TABLE xk_tasks(id integer PRIMARY KEY,learner_id integer NOT NULL,course_id integer NOT NULL,title text NOT NULL CHECK(char_length(btrim(title))>0),minutes integer NOT NULL CHECK(minutes BETWEEN 0 AND 120),done boolean NOT NULL DEFAULT false,FOREIGN KEY(learner_id,course_id) REFERENCES xk_enrollments(learner_id,course_id));
CREATE INDEX idx_pending_tasks ON xk_tasks(learner_id,id) WHERE NOT done;
CREATE TABLE xk_events(event_key text NOT NULL,task_id integer NOT NULL REFERENCES xk_tasks(id),minutes integer NOT NULL CHECK(minutes>=0),PRIMARY KEY(task_id,event_key));
CREATE VIEW xk_progress WITH(security_invoker=true) AS
SELECT e.learner_id,c.id AS course_id,c.title,COUNT(t.id) AS tasks,COALESCE(SUM(t.minutes) FILTER(WHERE t.done),0) AS completed_minutes
FROM xk_enrollments e JOIN xk_courses c ON c.id=e.course_id
LEFT JOIN xk_tasks t ON t.learner_id=e.learner_id AND t.course_id=e.course_id
WHERE e.learner_id=(SELECT id FROM xk_learners WHERE database_role=current_user)
GROUP BY e.learner_id,c.id,c.title;
`,
'demo.sql':String.raw`SET client_encoding='UTF8';
BEGIN;
INSERT INTO xk_learners VALUES(1,'课堂小林',current_user),(2,'课堂小周','other_reader');
INSERT INTO xk_courses VALUES(1,'Java'),(2,'Rust');
INSERT INTO xk_enrollments VALUES(1,1),(1,2),(2,1);
INSERT INTO xk_tasks VALUES(1,1,1,'练习循环',25,false),(2,1,1,'练习方法',40,false),(3,1,2,'认识变量',0,true),(4,2,1,'完成判断',15,false);
COMMIT;
`,
'security.sql':String.raw`ALTER TABLE xk_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE xk_tasks FORCE ROW LEVEL SECURITY;
CREATE POLICY own_tasks ON xk_tasks
USING(learner_id=(SELECT id FROM xk_learners WHERE database_role=current_user))
WITH CHECK(learner_id=(SELECT id FROM xk_learners WHERE database_role=current_user));
ALTER TABLE xk_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE xk_events FORCE ROW LEVEL SECURITY;
CREATE POLICY own_events ON xk_events
USING(EXISTS(SELECT 1 FROM xk_tasks WHERE xk_tasks.id=task_id))
WITH CHECK(EXISTS(SELECT 1 FROM xk_tasks WHERE xk_tasks.id=task_id));
-- Each reader role must be created and granted privileges by the owner/administrator separately.
-- Applications must not own tables or have SUPERUSER/BYPASSRLS/CREATEROLE privileges.
`,
'queries.sql':String.raw`SET client_encoding='UTF8';
SELECT id,title,minutes,done FROM xk_tasks ORDER BY id;
SELECT learner_id,title,tasks,completed_minutes FROM xk_progress ORDER BY learner_id,course_id;
PREPARE rename_task(text,integer) AS UPDATE xk_tasks SET title=$1 WHERE id=$2 RETURNING id,title;
EXECUTE rename_task('星图'' OR 1=1 --',1);
DEALLOCATE rename_task;
`,
'check.sql':String.raw`SET client_encoding='UTF8';
BEGIN;
DO $$ BEGIN
 IF (SELECT COUNT(*) FROM xk_tasks)<>3 THEN RAISE EXCEPTION '普通课堂所有者应仅看本人3项'; END IF;
END $$;
UPDATE xk_tasks SET done=true WHERE id=1;
INSERT INTO xk_events VALUES('test-e1',1,25);
INSERT INTO xk_events VALUES('test-e1',1,25) ON CONFLICT(task_id,event_key) DO NOTHING;
DO $$ DECLARE rejected boolean:=false; BEGIN
 IF (SELECT completed_minutes FROM xk_progress WHERE course_id=1)<>25 THEN RAISE EXCEPTION '完成口径错误'; END IF;
 IF (SELECT COUNT(*) FROM xk_events)<>1 THEN RAISE EXCEPTION '重复事件被多算'; END IF;
 BEGIN UPDATE xk_tasks SET minutes=-1 WHERE id=1; EXCEPTION WHEN check_violation THEN rejected:=true; END;
 IF NOT rejected THEN RAISE EXCEPTION '分钟约束未生效'; END IF;
 rejected:=false;
 BEGIN INSERT INTO xk_tasks VALUES(99,1,999,'缺失选课',25,false); EXCEPTION WHEN foreign_key_violation THEN rejected:=true; END;
 IF NOT rejected THEN RAISE EXCEPTION '组合外键未生效'; END IF;
END $$;
ROLLBACK;
DO $$ BEGIN
 IF (SELECT done FROM xk_tasks WHERE id=1) THEN RAISE EXCEPTION '任务未回滚'; END IF;
 IF (SELECT COUNT(*) FROM xk_events)<>0 THEN RAISE EXCEPTION '事件未回滚'; END IF;
END $$;
SELECT 'PostgreSQL结构、RLS、事务与报表检查通过';
`,
'concurrency.md':`# 两个真实连接

两个普通课堂角色客户端连接同一独立库，先完成schema/demo/security。不是两个网页代码框里的模拟。

A：BEGIN; SELECT minutes FROM xk_tasks WHERE id=1 FOR UPDATE;
B：BEGIN; SELECT minutes FROM xk_tasks WHERE id=1 FOR UPDATE NOWAIT; 应报55P03，先ROLLBACK。
A仍持锁时，B执行BEGIN; SELECT id FROM xk_tasks WHERE NOT done ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED; 应跳过1而取2，然后ROLLBACK。
A COMMIT后，B再次NOWAIT取1应成功，结束ROLLBACK。

快照：A先BEGIN ISOLATION LEVEL REPEATABLE READ;并查询id1分钟25。B改30并提交，A普通查询仍25，A COMMIT后新查询看30，最后恢复25。READ COMMITTED重做，A第二条语句看30。

失败事务：BEGIN;后试写负分钟触发23514，继续SELECT会提示25P02。必须ROLLBACK或回到预先保存点，再继续有效业务。不要吞掉全部数据库错误当成功。
`,
'backup.md':`# 实际备份与恢复

实验管理员准备两个独立库，均让自己的普通课堂角色拥有。使用同一角色恢复便于核对，不能覆盖业务数据库。

pg_dump --host=127.0.0.1 --username=YOUR_LAB_USER --format=custom --no-owner --no-privileges --file=study.backup SOURCE_LAB_DB

pg_restore --host=127.0.0.1 --username=YOUR_LAB_USER --dbname=EMPTY_RESTORE_DB --no-owner --no-privileges --exit-on-error study.backup

重要：启用FORCE RLS后，普通所有者不能任意导出全部受保护数据。完整课堂备份由自己的隔离管理员执行；普通角色导出需明确仅本人范围，不能把权限报错强行绕过后宣称完整备份。作者验收使用隔离管理员完整导出，再恢复给普通所有者验证RLS与check.sql。真实生产备份权限另设计。

验证表、索引、视图、策略和中文记录；用普通课堂角色执行check.sql，应仅看到本人3条任务。另一角色仍不能看到本人任务。备份格式custom由工具直接写文件，避免PowerShell文本管道改变编码。

备份不自动包含所有角色、全局配置与外部文件，恢复目标需要先准备合适角色。存在文件不是验收，实际恢复并核对才是。
`
};
