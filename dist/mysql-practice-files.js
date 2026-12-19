export const mysqlFiles={
'schema.sql':String.raw`SET NAMES utf8mb4 COLLATE utf8mb4_0900_as_cs;
-- Only run inside a new, empty, dedicated classroom database. No DROP/overwrite.
CREATE TABLE xk_learners(id INT PRIMARY KEY,name VARCHAR(40) NOT NULL) ENGINE=InnoDB;
CREATE TABLE xk_courses(id INT PRIMARY KEY,title VARCHAR(80) NOT NULL) ENGINE=InnoDB;
CREATE TABLE xk_enrollments(learner_id INT,course_id INT,PRIMARY KEY(learner_id,course_id),FOREIGN KEY(learner_id) REFERENCES xk_learners(id),FOREIGN KEY(course_id) REFERENCES xk_courses(id)) ENGINE=InnoDB;
CREATE TABLE xk_tasks(id INT PRIMARY KEY,learner_id INT NOT NULL,course_id INT NOT NULL,title VARCHAR(100) NOT NULL,minutes INT NOT NULL,done BOOLEAN NOT NULL DEFAULT 0,CONSTRAINT xk_minutes CHECK(minutes BETWEEN 0 AND 120),CONSTRAINT xk_done CHECK(done IN(0,1)),CONSTRAINT xk_title CHECK(CHAR_LENGTH(TRIM(title))>0),FOREIGN KEY(learner_id,course_id) REFERENCES xk_enrollments(learner_id,course_id),INDEX idx_learner_done(learner_id,done,id)) ENGINE=InnoDB;
CREATE TABLE xk_events(event_key VARCHAR(64) PRIMARY KEY,task_id INT NOT NULL,minutes INT NOT NULL CHECK(minutes>=0),FOREIGN KEY(task_id) REFERENCES xk_tasks(id)) ENGINE=InnoDB;
CREATE SQL SECURITY INVOKER VIEW xk_progress AS
SELECT e.learner_id,c.id AS course_id,c.title,COUNT(t.id) AS tasks,COALESCE(SUM(CASE WHEN t.done=1 THEN t.minutes ELSE 0 END),0) AS completed_minutes
FROM xk_enrollments e JOIN xk_courses c ON c.id=e.course_id
LEFT JOIN xk_tasks t ON t.learner_id=e.learner_id AND t.course_id=e.course_id
GROUP BY e.learner_id,c.id,c.title;
`,
'demo.sql':String.raw`SET NAMES utf8mb4;
START TRANSACTION;
INSERT INTO xk_learners VALUES (1,'课堂小林'),(2,'课堂小周');
INSERT INTO xk_courses VALUES (1,'Java'),(2,'Rust');
INSERT INTO xk_enrollments VALUES (1,1),(1,2),(2,1);
INSERT INTO xk_tasks(id,learner_id,course_id,title,minutes,done) VALUES (1,1,1,'练习循环',25,0),(2,1,1,'练习方法',40,0),(3,1,2,'认识变量',0,1),(4,2,1,'完成判断',15,0);
COMMIT;
`,
'queries.sql':String.raw`SET NAMES utf8mb4;
-- Identity is a teaching value, not real authentication. A web app must bind trusted user identity.
SET @learner=1;
SELECT id,title,minutes,done FROM xk_tasks WHERE learner_id=@learner ORDER BY id;
SELECT learner_id,title,tasks,completed_minutes FROM xk_progress WHERE learner_id=@learner ORDER BY course_id;
-- Bind values, never concatenate user input into executable SQL.
SET @title='星图'' OR 1=1 --';
PREPARE rename_task FROM 'UPDATE xk_tasks SET title=? WHERE id=? AND learner_id=?';
SET @task=1;
EXECUTE rename_task USING @title,@task,@learner;
DEALLOCATE PREPARE rename_task;
SELECT id,title FROM xk_tasks WHERE learner_id=@learner AND id=@task;
`,
'check.sql':String.raw`SET NAMES utf8mb4;
DELIMITER $$
CREATE PROCEDURE xk_verify() SQL SECURITY INVOKER
BEGIN
 DECLARE rejected INT DEFAULT 0;
 IF (SELECT COUNT(*) FROM xk_learners)<>2 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='假用户数量不符'; END IF;
 IF (SELECT COUNT(*) FROM xk_tasks)<>4 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='任务数量不符'; END IF;
 START TRANSACTION;
 UPDATE xk_tasks SET done=1 WHERE id=1 AND learner_id=1;
 IF (SELECT completed_minutes FROM xk_progress WHERE learner_id=1 AND course_id=1)<>25 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='完成口径不符'; END IF;
 INSERT INTO xk_events VALUES ('test-e1',1,25);
 INSERT INTO xk_events VALUES ('test-e1',1,25) AS incoming ON DUPLICATE KEY UPDATE minutes=xk_events.minutes;
 IF (SELECT COUNT(*) FROM xk_events WHERE event_key='test-e1')<>1 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='重复事件被多算'; END IF;
 BEGIN
  DECLARE CONTINUE HANDLER FOR SQLEXCEPTION SET rejected=1;
  UPDATE xk_tasks SET minutes=-1 WHERE id=1;
 END;
 IF rejected<>1 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='负数约束没有生效'; END IF;
 SET rejected=0;
 BEGIN
  DECLARE CONTINUE HANDLER FOR SQLEXCEPTION SET rejected=1;
  INSERT INTO xk_tasks(id,learner_id,course_id,title,minutes,done) VALUES (99,1,999,'不存在课程',25,0);
 END;
 IF rejected<>1 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='外键没有生效'; END IF;
 ROLLBACK;
 IF (SELECT done FROM xk_tasks WHERE id=1)<>0 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='事务没有回滚'; END IF;
 IF (SELECT COUNT(*) FROM xk_events)<>0 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='事件没有回滚'; END IF;
END$$
DELIMITER ;
CALL xk_verify();
DROP PROCEDURE xk_verify;
SELECT 'MySQL结构、事务与报表检查通过';
`,
'concurrency.md':`# 两个会话的真实并发实验

先完成schema.sql与demo.sql，两个mysql客户端连接同一个独立练习库。使用假数据，不在常用库试验。

1. 会话A：START TRANSACTION; SELECT minutes FROM xk_tasks WHERE id=1 FOR UPDATE;
2. A保持事务。会话B：START TRANSACTION; SELECT minutes FROM xk_tasks WHERE id=1 FOR UPDATE NOWAIT;
3. B应立即报告锁定读无法取得锁；执行ROLLBACK。A执行COMMIT后，B再次START TRANSACTION并执行同一FOR UPDATE NOWAIT，此次成功，最后ROLLBACK。
4. 验证可见性：A设置SET SESSION TRANSACTION ISOLATION LEVEL REPEATABLE READ，再START TRANSACTION; SELECT minutes FROM xk_tasks WHERE id=1;。
5. B执行UPDATE xk_tasks SET minutes=30 WHERE id=1;并确保提交。A普通SELECT仍看25，COMMIT后新查询才看30。随后恢复25。
6. 把A改READ COMMITTED重做，A后一次普通SELECT看见B新提交30。结束所有事务，恢复25。

普通快照读与锁定读不同。NOWAIT、隔离与约束分别提供证据。按固定顺序加锁、短事务并处理死锁重试；不能让聊天或用户输入发生在长时间持锁中。
`,
'backup.md':`# 备份与实际恢复

只在独立课堂数据库测试。以下xk_course_lab与xk_course_restore需由自己的实验管理员新建，不能指向真实业务库。用户名按自己的实验账号填写，-p交互输入密码，不写入脚本或截图。

Windows终端：mysqldump --host=127.0.0.1 --user=YOUR_LAB_USER -p --single-transaction --no-tablespaces --set-gtid-purged=OFF --routines --triggers --result-file=backup.sql xk_course_lab

然后连接新的空xk_course_restore，在mysql客户端内执行SOURCE backup.sql;，再执行SELECT COUNT(*) FROM xk_tasks;以及SELECT * FROM xk_progress ORDER BY learner_id,course_id;核对结构、4条任务和3条选课报表，运行SOURCE check.sql;。

PowerShell不支持传统的输入重定向符号，小白可直接使用mysql客户端SOURCE命令。备份由--result-file直接写文件，避免终端编码改变中文。

导出时应有足够读表与对象权限。single-transaction主要提供InnoDB一致性，不能覆盖并发DDL、全部账户与服务器配置。备份文件可能含个人信息，需受控保存。只有真实导入并核对结果，才能说本次恢复实验通过。
`
};
