// The single-file playground cannot show package boundaries or run _test.go files.
const projects = {
  'go-22': {
    title:'让 main 调用另一个包里的函数',
    steps:[
      '在一个新的空目录执行 go mod init example.org/study。把 main.go 放在这里，新建 stats 子目录，把 total.go 放进 stats。',
      '从根目录执行 go run .，观察输出。再执行 go list ./...，把列出的两个包名与 main.go 里的导入路径对照。',
      '只把 total.go 的 Total 改成 total，重新运行。入口包不能再访问这个名字。改回大写后再试一次。'
    ],
    files:[['main.go',`package main

import (
	"fmt"

	"example.org/study/stats"
)

func main() {
	fmt.Println(stats.Total([]int{10, 20}))
}`],['stats/total.go',`package stats

func Total(values []int) int {
	n := 0
	for _, value := range values {
		n += value
	}
	return n
}`]]
  },
  'go-23': {
    title:'让 go test 找出算错的那一组',
    steps:[
      '在另一个空目录执行 go mod init example.org/studytest，把 sum.go 和 sum_test.go 放在一起。',
      '执行 go test -v ./...。文件名以 _test.go 结尾，函数名以 Test 开头，测试工具会自动找到 TestSum。这里不需要 main。',
      '把 sum.go 中的初值 0 改为 1。再次执行命令，读出 FAIL 下的输入、实际值和预期值。恢复为 0 后再测一次。'
    ],
    files:[['sum.go',`package studytest

func sum(values []int) int {
	n := 0
	for _, v := range values {
		n += v
	}
	return n
}`],['sum_test.go',`package studytest

import "testing"

func TestSum(t *testing.T) {
	cases := []struct {
		in   []int
		want int
	}{
		{nil, 0},
		{[]int{5}, 5},
		{[]int{2, 3}, 5},
	}
	for _, tc := range cases {
		if got := sum(tc.in); got != tc.want {
			t.Errorf("sum(%v) = %d; want %d", tc.in, got, tc.want)
		}
	}
}`]]
  },
  'go-24': {
    title:'用边界测试和示例一起检查上限',
    steps:[
      '在新的空目录执行 go mod init example.org/boundary，将 clamp.go 和 clamp_test.go 放在同一目录。',
      '执行 go test -v ./...。TestClamp 检查四组输入；ExampleClamp 把实际打印的内容与 Output 注释里的答案比较。',
      '仅把 clamp.go 里的 return 100 改成 return 99，再运行测试。找出哪个输入让两个检查都失败，恢复原值后复测。'
    ],
    files:[['clamp.go',`package boundary

func Clamp(n int) int {
	if n < 0 {
		return 0
	}
	if n > 100 {
		return 100
	}
	return n
}`],['clamp_test.go',`package boundary

import (
	"fmt"
	"testing"
)

func TestClamp(t *testing.T) {
	cases := []struct{ in, want int }{{-1, 0}, {0, 0}, {100, 100}, {101, 100}}
	for _, tc := range cases {
		if got := Clamp(tc.in); got != tc.want {
			t.Errorf("Clamp(%d) = %d; want %d", tc.in, got, tc.want)
		}
	}
}

func ExampleClamp() {
	fmt.Println(Clamp(101))
	// Output: 100
}`]]
  }
};
export function localLab(lesson, experiment) {
  const project = projects[lesson.id];
  if (project) return {...lesson.lab,...project};
  if (lesson.lab.title !== '在自己的电脑巩固本课') return lesson.lab;
  const {title,setup,task,change,expected}=experiment;
  return {title,steps:[setup,task,change],verify:expected};
}
