import {projectStart} from './project-history.js';
import {programmingCourses} from './programming-courses.js';

// SQL 项目不是把 61 道独立题拼在一起，而是沿着同一座“星空图书馆”逐课添建。
// 每课保留前面的 SQL，再追加一个当前结果区；运行器会执行全部历史语句，只显示最后一个结果区。
export const journey = new Map();
export const projectBase = projectStart(journey, source => source);
export {restoreProject,checkpoint,projectHistory} from './project-history.js';

const specs = [
 ['从书架读出第一张清单',`SELECT id, title, category FROM books ORDER BY id;`,'1\t星空手册\t科学\n2\t编程起步\t编程\n3\t观测笔记\t科学\n4\t海边来信\t文学','SELECT FROM ORDER BY'],
 ['计算两本书的合计价格',`SELECT price + 25 AS total_price FROM books WHERE id = 1;`,'57','SELECT AS'],
 ['列出不重复的类别',`SELECT DISTINCT category FROM books ORDER BY category;`,'文学\n科学\n编程','DISTINCT'],
 ['按价格从高到低找前两本',`SELECT title, price FROM books ORDER BY price DESC, id LIMIT 2;`,'编程起步\t48\n星空手册\t32','ORDER BY LIMIT'],
 ['只看科学类书籍',`SELECT title FROM books WHERE category = '科学' ORDER BY id;`,'星空手册\n观测笔记','WHERE'],
 ['一次查出科学和文学',`SELECT title, category FROM books WHERE category IN ('科学','文学') ORDER BY id;`,'星空手册\t科学\n观测笔记\t科学\n海边来信\t文学','IN'],
 ['查价格区间',`SELECT title, price FROM books WHERE price BETWEEN 20 AND 40 ORDER BY price;`,'观测笔记\t25\n星空手册\t32','BETWEEN'],
 ['书名记得一部分也能找',`SELECT title FROM books WHERE title LIKE '%笔%' OR title LIKE '%海%' ORDER BY id;`,'观测笔记\n海边来信','LIKE'],
 ['用 VALUES 做一张小表',`WITH sample(name, minutes) AS (VALUES ('读书',20),('整理',10)) SELECT name, minutes FROM sample ORDER BY minutes DESC;`,'读书\t20\n整理\t10','WITH VALUES'],
 ['把多个条件分组写清楚',`SELECT title FROM books WHERE (category='科学' AND price<30) OR category='文学' ORDER BY id;`,'观测笔记\n海边来信','AND OR'],
 ['分页前先让顺序稳定',`SELECT id, title FROM books ORDER BY price DESC, id LIMIT 2 OFFSET 1;`,'1\t星空手册\n3\t观测笔记','LIMIT OFFSET'],
 ['认识 NULL 的未知结果',`WITH scores(score) AS (VALUES (NULL),(0),(5)) SELECT COUNT(*) FROM scores WHERE score <> 5;`,'1','NULL'],
 ['数一数书架上的书',`SELECT COUNT(*) AS book_count FROM books;`,'4','COUNT'],
 ['比较 COUNT(*) 和 COUNT(列)',`WITH scores(score) AS (VALUES (0),(0),(NULL)) SELECT COUNT(*), COUNT(score), COUNT(DISTINCT score) FROM scores;`,'3\t2\t1','COUNT DISTINCT'],
 ['算总价、均价和最高价',`SELECT SUM(price), ROUND(AVG(price),1), MAX(price) FROM books;`,'123\t30.8\t48','SUM AVG MAX'],
 ['把借阅数算成比例',`SELECT CAST(COUNT(*) AS REAL) / (SELECT COUNT(*) FROM books) FROM loans;`,'0.75','CAST'],
 ['按类别统计数量',`SELECT category, COUNT(*) FROM books GROUP BY category ORDER BY category;`,'文学\t1\n科学\t2\n编程\t1','GROUP BY'],
 ['先筛书再筛类别合计',`SELECT category, SUM(price) FROM books WHERE price >= 25 GROUP BY category HAVING SUM(price) >= 50;`,'科学\t57','HAVING'],
 ['用 CASE 给书分级',`SELECT title, CASE WHEN price>=40 THEN '高价' WHEN price>=25 THEN '中价' ELSE '平价' END FROM books ORDER BY id;`,'星空手册\t中价\n编程起步\t高价\n观测笔记\t中价\n海边来信\t平价','CASE WHEN'],
 ['把符合条件的书变成 1',`SELECT SUM(CASE WHEN price>=30 THEN 1 ELSE 0 END) FROM books;`,'2','SUM CASE'],
 ['把书目和借阅接起来',`SELECT books.title, loans.student FROM books JOIN loans ON loans.book_id=books.id ORDER BY loans.id;`,'星空手册\t阿宁\n观测笔记\t小林\n星空手册\t小林','JOIN ON'],
 ['看见连接后一对多的行数',`SELECT books.title, COUNT(loans.id) FROM books LEFT JOIN loans ON loans.book_id=books.id GROUP BY books.id ORDER BY books.id;`,'星空手册\t2\n编程起步\t0\n观测笔记\t1\n海边来信\t0','LEFT JOIN COUNT'],
 ['让从未借出的书也留下来',`SELECT books.title FROM books LEFT JOIN loans ON loans.book_id=books.id WHERE loans.id IS NULL ORDER BY books.id;`,'编程起步\n海边来信','LEFT JOIN IS NULL'],
 ['外连接计数不把空行算进去',`SELECT books.title, COUNT(loans.id) FROM books LEFT JOIN loans ON loans.book_id=books.id GROUP BY books.id HAVING COUNT(loans.id)=0 ORDER BY books.id;`,'编程起步\t0\n海边来信\t0','COUNT LEFT'],
 ['左连接的限制写在 ON',`SELECT books.title, loans.student FROM books LEFT JOIN loans ON loans.book_id=books.id AND loans.student='小林' ORDER BY books.id;`,'星空手册\t小林\n编程起步\tNULL\n观测笔记\t小林\n海边来信\tNULL','ON'],
 ['从空表设计借阅登记',`CREATE TABLE IF NOT EXISTS library_members(id INTEGER PRIMARY KEY, name TEXT NOT NULL); INSERT OR IGNORE INTO library_members VALUES(1,'阿宁'),(2,'小林'); SELECT COUNT(*) FROM library_members;`,'2','CREATE TABLE INSERT'],
 ['完整插入一条借阅',`CREATE TABLE IF NOT EXISTS library_log(id INTEGER PRIMARY KEY, member_id INTEGER, book_id INTEGER, returned INTEGER DEFAULT 0); INSERT OR IGNORE INTO library_log VALUES(1,1,2,0); SELECT member_id, book_id, returned FROM library_log;`,'1\t2\t0','INSERT'],
 ['给表加上主键、唯一和 CHECK',`CREATE TABLE IF NOT EXISTS library_shelves(code TEXT PRIMARY KEY, label TEXT UNIQUE, capacity INTEGER CHECK(capacity>0)); INSERT OR IGNORE INTO library_shelves VALUES('A','天文',12); SELECT code, label, capacity FROM library_shelves;`,'A\t天文\t12','PRIMARY KEY UNIQUE CHECK'],
 ['只更新预览过的记录',`UPDATE library_log SET returned=1 WHERE id=1 AND returned=0; SELECT id, returned FROM library_log;`,'1\t1','UPDATE WHERE'],
 ['修改前先 SELECT 预览范围',`SELECT id, returned FROM library_log WHERE returned=1;`,'1\t1','SELECT WHERE'],
 ['按编号撤销一条误录',`DELETE FROM library_log WHERE id=1; SELECT COUNT(*) FROM library_log;`,'0','DELETE'],
 ['事务失败就整体回滚',`BEGIN; INSERT INTO library_log VALUES(2,2,3,0); ROLLBACK; SELECT COUNT(*) FROM library_log;`,'0','BEGIN ROLLBACK'],
 ['用外键挡住不存在的书',`PRAGMA foreign_keys=ON; CREATE TABLE IF NOT EXISTS library_borrow(id INTEGER PRIMARY KEY, member_id INTEGER REFERENCES library_members(id), book_id INTEGER REFERENCES books(id)); INSERT OR IGNORE INTO library_borrow VALUES(1,1,1); SELECT COUNT(*) FROM library_borrow;`,'1','FOREIGN KEY'],
 ['拆出书和作者的多对多关系',`CREATE TABLE IF NOT EXISTS library_authors(id INTEGER PRIMARY KEY,name TEXT); CREATE TABLE IF NOT EXISTS library_book_authors(book_id INTEGER,author_id INTEGER,PRIMARY KEY(book_id,author_id)); INSERT OR IGNORE INTO library_authors VALUES(1,'林老师'); INSERT OR IGNORE INTO library_book_authors VALUES(1,1); SELECT books.title, library_authors.name FROM books JOIN library_book_authors ON library_book_authors.book_id=books.id JOIN library_authors ON library_authors.id=library_book_authors.author_id;`,'星空手册\t林老师','JOIN'],
 ['用 COALESCE 补显示文字',`SELECT books.title, COALESCE(loans.student,'暂未借出') FROM books LEFT JOIN loans ON loans.book_id=books.id AND loans.id=2 ORDER BY books.id;`,'星空手册\t暂未借出\n编程起步\t暂未借出\n观测笔记\t小林\n海边来信\t暂未借出','COALESCE'],
 ['用子查询找高于平均价',`SELECT title, price FROM books WHERE price > (SELECT AVG(price) FROM books) ORDER BY price;`,'星空手册\t32\n编程起步\t48','SELECT AVG'],
 ['用 EXISTS 检查有没有借阅',`SELECT title FROM books b WHERE EXISTS (SELECT 1 FROM loans l WHERE l.book_id=b.id) ORDER BY b.id;`,'星空手册\n观测笔记','EXISTS'],
 ['理解 NOT IN 遇到 NULL',`WITH blocked(id) AS (VALUES (2),(NULL)) SELECT COUNT(*) FROM books WHERE id NOT IN (SELECT id FROM blocked);`,'0','NOT IN'],
 ['用 UNION 合并两张清单',`SELECT title FROM books WHERE category='科学' UNION SELECT title FROM books WHERE price<30 ORDER BY title;`,'星空手册\n海边来信\n观测笔记','UNION'],
 ['用 WITH 给中间结果命名',`WITH expensive AS (SELECT * FROM books WHERE price>=30) SELECT COUNT(*) FROM expensive;`,'2','WITH'],
 ['先汇总再连接',`WITH counts AS (SELECT book_id,COUNT(*) n FROM loans GROUP BY book_id) SELECT books.title,COALESCE(counts.n,0) FROM books LEFT JOIN counts ON counts.book_id=books.id ORDER BY books.id;`,'星空手册\t2\n编程起步\t0\n观测笔记\t1\n海边来信\t0','WITH JOIN'],
 ['递归生成一排编号',`WITH RECURSIVE nums(n) AS (SELECT 1 UNION ALL SELECT n+1 FROM nums WHERE n<4) SELECT n FROM nums;`,'1\n2\n3\n4','WITH RECURSIVE'],
 ['给借阅量排名',`SELECT book_id, COUNT(*) n, RANK() OVER(ORDER BY COUNT(*) DESC) FROM loans GROUP BY book_id ORDER BY book_id;`,'1\t2\t1\n3\t1\t2','RANK OVER'],
 ['按类别做累计统计',`SELECT category, title, price, SUM(price) OVER(PARTITION BY category ORDER BY price,id) FROM books ORDER BY category,price,id;`,'文学\t海边来信\t18\t18\n科学\t观测笔记\t25\t25\n科学\t星空手册\t32\t57\n编程\t编程起步\t48\t48','PARTITION BY'],
 ['明确窗口只看当前和上一行',`WITH x(pos,n) AS (VALUES(1,3),(2,8),(3,2)) SELECT n,SUM(n) OVER(ORDER BY pos ROWS BETWEEN 1 PRECEDING AND CURRENT ROW) FROM x;`,'3\t3\n8\t11\n2\t10','ROWS'],
 ['比较并列名次',`WITH x(name,score) AS (VALUES('甲',9),('乙',9),('丙',7)) SELECT name,RANK() OVER(ORDER BY score DESC),DENSE_RANK() OVER(ORDER BY score DESC) FROM x;`,'甲\t1\t1\n乙\t1\t1\n丙\t3\t2','DENSE_RANK'],
 ['每类取前两本',`WITH ranked AS (SELECT title,category,ROW_NUMBER() OVER(PARTITION BY category ORDER BY price DESC) n FROM books) SELECT category,title FROM ranked WHERE n<=2 ORDER BY category,n;`,'文学\t海边来信\n科学\t星空手册\n科学\t观测笔记\n编程\t编程起步','ROW_NUMBER'],
 ['整理书名文本',`SELECT TRIM(LOWER('  星空手册  '));`,'星空手册','TRIM LOWER'],
 ['计算借阅到期日',`CREATE TABLE IF NOT EXISTS library_dates(id INTEGER PRIMARY KEY, borrowed TEXT, days INTEGER); INSERT OR IGNORE INTO library_dates VALUES(1,'2026-12-19',14); SELECT date(borrowed,'+'||days||' day') FROM library_dates;`,'2027-01-02','date'],
 ['用下月初作为日期上界',`WITH x(d) AS (VALUES('2026-04-30 23:59'),('2026-05-01 00:00')) SELECT COUNT(*) FROM x WHERE d>='2026-04-01' AND d<'2026-05-01';`,'1','date range'],
 ['清洗后再统计类别',`WITH raw(v) AS (VALUES(' 科学 '),('科学'),(' 文学 ')) SELECT LOWER(TRIM(v)),COUNT(*) FROM raw GROUP BY LOWER(TRIM(v)) ORDER BY 1;`,'文学\t1\n科学\t2','TRIM GROUP'],
 ['把常用查询保存成 VIEW',`CREATE VIEW IF NOT EXISTS available_books AS SELECT id,title,price FROM books WHERE id NOT IN (SELECT book_id FROM loans); SELECT title FROM available_books ORDER BY id;`,'编程起步\n海边来信','CREATE VIEW'],
 ['用触发器留下改价记录',`CREATE TABLE IF NOT EXISTS price_audit(book_id INTEGER, old_price INTEGER, new_price INTEGER); CREATE TRIGGER IF NOT EXISTS audit_price AFTER UPDATE OF price ON books BEGIN INSERT INTO price_audit VALUES(old.id,old.price,new.price); END; UPDATE books SET price=price+1 WHERE id=4; SELECT book_id,old_price,new_price FROM price_audit;`,'4\t18\t19','TRIGGER'],
 ['用索引帮助常用筛选',`CREATE INDEX IF NOT EXISTS idx_books_category_price ON books(category,price); SELECT COUNT(*) FROM books WHERE category='科学' AND price>20;`,'2','CREATE INDEX'],
 ['联合索引要围绕查询设计',`SELECT name FROM sqlite_master WHERE type='index' AND name='idx_books_category_price';`,'idx_books_category_price','sqlite_master'],
 ['一次事务完成借阅登记',`BEGIN; INSERT OR IGNORE INTO library_borrow VALUES(2,2,3); UPDATE books SET price=price WHERE id=3; COMMIT; SELECT COUNT(*) FROM library_borrow;`,'2','BEGIN COMMIT'],
 ['用 SAVEPOINT 只撤销后半段',`BEGIN; SAVEPOINT one; INSERT OR IGNORE INTO library_borrow VALUES(3,2,4); ROLLBACK TO one; RELEASE one; COMMIT; SELECT COUNT(*) FROM library_borrow;`,'2','SAVEPOINT'],
 ['观察同一文件的锁边界',`CREATE TABLE IF NOT EXISTS lock_note(message TEXT); INSERT INTO lock_note VALUES('同一文件的写入需要排队'); SELECT message FROM lock_note;`,'同一文件的写入需要排队','CREATE TABLE'],
 ['建立可校验的借阅模型',`CREATE TABLE IF NOT EXISTS final_loans(id INTEGER PRIMARY KEY,book_id INTEGER NOT NULL REFERENCES books(id),member_id INTEGER NOT NULL REFERENCES library_members(id),borrowed TEXT NOT NULL,returned TEXT); INSERT OR IGNORE INTO final_loans VALUES(1,1,1,'2026-12-19',NULL); SELECT COUNT(*) FROM final_loans;`,'1','NOT NULL REFERENCES'],
 ['完成图书借阅分析报表',`WITH stats AS (SELECT b.title,COUNT(f.id) borrow_count,MAX(f.borrowed) last_borrow FROM books b LEFT JOIN final_loans f ON f.book_id=b.id GROUP BY b.id) SELECT title,borrow_count,COALESCE(last_borrow,'从未借出') FROM stats ORDER BY borrow_count DESC,title;`,'星空手册\t1\t2026-12-19\n海边来信\t0\t从未借出\n编程起步\t0\t从未借出\n观测笔记\t0\t从未借出','WITH LEFT JOIN'],
 ['用事务和审计闭环',`BEGIN; INSERT OR IGNORE INTO final_loans VALUES(2,3,2,'2026-12-19',NULL); INSERT INTO price_audit VALUES(3,25,26); COMMIT; SELECT (SELECT COUNT(*) FROM final_loans),(SELECT COUNT(*) FROM price_audit WHERE book_id=3);`,'2\t2','TRANSACTION SELECT']
];

function reqs(words) { return words.split(' ').map(word => ({any:[word],message:'本课需要看到 '+word+'，先在当前结果区完成这一小步。'})); }
let source='';
const sqlCourse = programmingCourses.find(course => course.id === 'sql');
for (let i=0;i<specs.length;i++) {
  const [title,sql,target,words]=specs[i];
  const id = sqlCourse.lessons[i].id;
  const section = `-- 第 ${i+1} 课：${title}\n-- 当前结果\n${sql}`;
  source += (source ? '\n\n' : '') + section;
  journey.set(id,{id,title,track:'journey',description:i===0?'从这里开始：先读出书架。以后每一课都在同一份 SQL 上继续添建，最终形成可运行的图书借阅库。':`保留前面已经通过的 SQL，在文件末尾的“当前结果”区完成：${title}。旧的结果区仍会执行，但网页只显示本课最后一个结果。`,answer:source+'\n',stdin:'',target:target+'\n',explanation:'先看本课结果，再把 SELECT、条件或表结构逐句对照。能运行只是第一步，还要确认结果确实说明了标题里的事情。',retry:'先只检查最后一个“当前结果”区：关键字是否写对，表名和字段名是否来自练习库？',hints:['先读最后一段 SQL，不要同时改前面已经通过的部分。','把查询拆成 SELECT、FROM、WHERE（如果有）分别核对。','运行后逐列对照本课目标，再继续下一课。'],requirements:reqs(words),extraCheck:''});
}
export const projectLessonIds=[...journey.keys()];

