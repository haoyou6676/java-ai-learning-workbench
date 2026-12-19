import { cCore } from './course-c-core.js';

const lesson=cCore.flatMap(([,lessons])=>lessons).find(item=>item.title==='综合项目：库存汇总工具');
const start=lesson?.example.indexOf('static int inventory_total(');
const end=lesson?.example.indexOf('\nint main',start);
if (!(start >= 0 && end > start)) throw new Error('C inventory example must expose the reusable total function.');
const core=lesson.example.slice(start,end).replace('static int inventory_total','int inventory_total');
export const inventoryFiles={
    'inventory.h':String.raw`#ifndef INVENTORY_H
#define INVENTORY_H
#include <stddef.h>
struct Item { const char *name; int count; };
int inventory_total(const struct Item *items, size_t count, int *out_total, size_t *out_empty);
#endif
`,
    'inventory.c':'#include "inventory.h"\n#include <limits.h>\n\n'+core+'\n',
    'main.c':String.raw`#include "inventory.h"
#include <errno.h>
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX_ITEMS 100
#define MAX_NAME 63
#define MAX_LINE 255

/* 1 = line, 0 = EOF, -1 = invalid or I/O failure. */
static int read_line(FILE *file, char *line) {
    size_t length = 0;
    int ch;
    while ((ch = fgetc(file)) != EOF && ch != '\n') {
        if (ch == 0 || length >= MAX_LINE) return -1;
        line[length++] = (char)ch;
    }
    if (ferror(file)) return -1;
    if (ch == EOF && length == 0) return 0;
    if (length > 0 && line[length - 1] == '\r') --length;
    line[length] = '\0';
    return 1;
}

static int parse_line(char *line, char *name, int *quantity) {
    char *tab = strchr(line, '\t');
    if (tab == NULL || strchr(tab + 1, '\t') != NULL) return 1;
    *tab = '\0';
    size_t length = strlen(line);
    if (length == 0 || length > MAX_NAME || tab[1] == '\0') return 1;
    int visible = 0;
    for (size_t i = 0; i < length; ++i) {
        unsigned char ch = (unsigned char)line[i];
        if (ch < 32 || ch == 127) return 1;
        if (ch != ' ') visible = 1;
    }
    if (!visible) return 1;
    for (char *digit = tab + 1; *digit != '\0'; ++digit)
        if (*digit < '0' || *digit > '9') return 1;
    errno = 0;
    char *end;
    long number = strtol(tab + 1, &end, 10);
    if (errno == ERANGE || *end != '\0' || number < 0 || number > INT_MAX) return 1;
    memcpy(name, line, length + 1);
    *quantity = (int)number;
    return 0;
}

int main(int argc, char **argv) {
    if (argc > 2) { fprintf(stderr, "usage: inventory [inventory.tsv]\n"); return 2; }
    const char *path = argc == 2 ? argv[1] : "inventory.tsv";
    FILE *file = fopen(path, "rb");
    if (file == NULL) { fprintf(stderr, "cannot open input\n"); return 1; }
    /* ponytail: 最多100条本地记录；大批数据需分批处理并保留全批失败规则。 */
    struct Item items[MAX_ITEMS];
    char names[MAX_ITEMS][MAX_NAME + 1];
    char line[MAX_LINE + 1];
    size_t count = 0, line_number = 0;
    int status, failed = 0;
    while ((status = read_line(file, line)) == 1) {
        ++line_number;
        if (count >= MAX_ITEMS || parse_line(line, names[count], &items[count].count) != 0) {
            fprintf(stderr, "invalid record at line %zu\n", line_number);
            failed = 1; break;
        }
        items[count].name = names[count];
        ++count;
    }
    if (status < 0) { fprintf(stderr, "invalid or unreadable line %zu\n", line_number + 1); failed = 1; }
    if (fclose(file) != 0) { fprintf(stderr, "cannot close input\n"); failed = 1; }
    if (failed) return 1;
    int total = 0;
    size_t empty = 0;
    if (inventory_total(items, count, &total, &empty) != 0) {
        fprintf(stderr, "invalid quantity or total overflow\n"); return 1;
    }
    printf("total:%d\nempty:%zu\n", total, empty);
    return 0;
}
`,
    'check.c':String.raw`#include "inventory.h"
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>

static void require(int condition, const char *name) {
    if (!condition) { fprintf(stderr, "failed: %s\n", name); exit(1); }
}
int main(void) {
    int total = 41;
    size_t empty = 42;
    require(inventory_total(NULL, 0, &total, &empty) == 0, "empty accepted");
    require(total == 0 && empty == 0, "empty results");
    struct Item good[] = {{"pen", 12}, {"book", 0}, {"paper", 8}};
    require(inventory_total(good, 3, &total, &empty) == 0, "normal accepted");
    require(total == 20 && empty == 1, "normal results");
    struct Item boundary[] = {{"max", INT_MAX}};
    require(inventory_total(boundary, 1, &total, &empty) == 0 && total == INT_MAX, "max accepted");
    struct Item bad[] = {{"max", INT_MAX}, {"one", 1}};
    total = 41; empty = 42;
    require(inventory_total(bad, 2, &total, &empty) != 0, "overflow rejected");
    require(total == 41 && empty == 42, "overflow preserves output");
    bad[0].count = -1;
    require(inventory_total(bad, 1, &total, &empty) != 0, "negative rejected");
    require(total == 41 && empty == 42, "negative preserves output");
    require(inventory_total(NULL, 1, &total, &empty) != 0, "invalid array rejected");
    require(inventory_total(good, 3, NULL, &empty) != 0, "null total rejected");
    require(inventory_total(good, 3, &total, NULL) != 0, "null empty rejected");
    puts("inventory checks passed");
    return 0;
}
`,
    'inventory.tsv':'pen\t12\nbook\t0\npaper\t8\n',
    'README.md':`# 库存汇总工具 · C11 课程交付

对应 c-36。汇总函数复用课堂示例，补齐真实文件、参数、边界检查和多文件构建；无需第三方库。

## 编译与使用
\`cc -std=c11 -Wall -Wextra -Werror main.c inventory.c -o inventory\`

\`cc -std=c11 -Wall -Wextra -Werror check.c inventory.c -o check\`

Windows 可用 gcc 或 clang 替代 cc；使用 Zig 时以 zig cc 开头，并给输出名增加 .exe。Linux/macOS 执行 ./inventory、./check；Windows PowerShell 执行 .\\inventory.exe、.\\check.exe。
默认读取启动目录中的 inventory.tsv；也可执行 inventory 文件路径。样例输出 total:20、empty:1。check 应输出 inventory checks passed；它使用真实返回值检查，不会因定义 NDEBUG 而关闭。

## 输入契约
每行名称、一个真实制表符、非负十进制整数；没有表头。示例文件已提供真实分隔符，不能用两个字符 \\t 代替它。
名称1—63字节，不能只有ASCII空格或含ASCII控制字符；UTF-8 中文按字节计长度，本程序不做完整Unicode合法性验证。数量只能有数字，不接受负号、加号、小数或尾随单位。
最多100条记录，每行最多255字节（不计LF，可包含CRLF中的CR）。空文件合法，空行非法；最后一行可以没有换行。重复名称按不同记录累计，不实现按名称合并或库存去重。
单条数量和累计总数都不能超过 INT_MAX。任何失败向 stderr 反馈并非零退出，stdout 不输出半份报告，也不修改原数据文件。

## 文件分工与所有权
inventory.h 声明结构与函数，inventory.c 只汇总；main.c 负责文件读取和严格解析；check.c 只验证核心契约。
名称保存在 main 的二维字符数组中，Item.name 指向其中对应一行。先完整统计再离开 main，期间这些地址始终有效；不能让它们指向反复覆盖的单个 line 缓冲区。
strtol 同时检查 errno、尾指针和 int 范围后才转换；每条通过后再增加 count，全部成功后才打印。FILE 打开后在成功和失败路线都关闭。

## 自己验证
修改库存后重跑，对照手工加总。再分别试空文件、0库存、负数、过大数字、非法字符、超长名称、第101条记录、累计溢出和文件不存在，检查没有成功报告且原文件不变。
独立扩展可以列出缺货名称：先写新需求和检查，再改输出；保留现有边界规则。这个工具面向小文件，不包含商品数据库、交互编辑或多人仓库管理。
`
};
