import java.util.*;
import java.net.*;
import java.io.*;
import java.math.*;
import java.util.concurrent.*;
public class OpenWitness {
    static void test(int n,Object x,Object y){if(!Objects.equals(x,y))throw new AssertionError(n+" "+x+" "+y); System.out.println("OPEN "+n);}
    static int f(int n){return n==0?5:3+f(n-1);}
    static void edit(ChapterWitness.Box box){box=new ChapterWitness.Box(7);box.n=11;}
    record Isbn(String key){public int hashCode(){return 0;}}
    static void display(String result,java.util.function.Consumer<String> out){out.accept(result);}
    static class BadClose implements AutoCloseable{final String msg;BadClose(String m){msg=m;}public void close()throws IOException{throw new IOException(msg);}}
    static AutoCloseable open(boolean fail) throws IOException {
        if (fail) throw new IOException("失败");
        return () -> {};
    }
    public static void main(String[] args)throws Exception{
        // 1: driver uses class-only directory, without source.
        int n=14;test(2,(1+n%4+"件")+"/"+("件"+1+n%4),"3件/件12");
        int p=50000;test(3,(long)(p*p)==2500000000L||((long)p*p)!=2500000000L,false);
        var sc=new Scanner("8\n\nZ");sc.nextInt();test(4,List.of(sc.nextLine(),sc.nextLine(),sc.nextLine()),List.of("","","Z"));
        int inputs=0;for(int age=0;age<100;age++)for(boolean signed:new boolean[]{false,true})if((age>=18&&signed)!=(age>18&&signed)){inputs++;if(age!=18||!signed)throw new AssertionError();}test(5,inputs,1);
        int total=0;var counts=new ArrayList<Integer>();for(int len:List.of(2,3,4)){for(int i=0;i<len-1;i++)total++;counts.add(total);}test(6,counts,List.of(1,3,6));
        test(7,f(2),11);int[] nums={3,8,12,20};int lo=0,hi=4;var ranges=new ArrayList<String>();while(true){ranges.add(lo+"-"+hi);if(lo==hi)break;int m=(lo+hi)/2;if(nums[m]<9)lo=m+1;else hi=m;}test(8,ranges,List.of("0-4","0-2","2-2"));
        String s="😀XY";test(9,s.substring(2)+s.substring(0,2),"XY😀");var b=new ChapterWitness.Box(3);edit(b);test(10,b.n,3);
        int[] original={0},internal=original,returned=internal.clone();original[0]=3;returned[0]=7;test(11,internal[0],3);
        test(12,new HashSet<>(List.of(new Isbn("A"),new Isbn("B"))).size(),2);
        var reports=new ArrayList<String>();String score="成绩"+(2+3);display(score,reports::add);display(score,x->reports.add("打印"+x));test(13,reports,List.of("成绩5","打印成绩5"));
        int[][] arr={{2}},copy=arr.clone(),deep={arr[0].clone()};arr[0][0]=9;test(14,copy[0][0]+","+deep[0][0],"9,2");
        var observations = new ArrayList<String>();
        for (boolean failAtOpen : new boolean[]{true,false}) {
            boolean entered = false;
            try (var a = new BadClose("关闭 A 失败"); var z = open(failAtOpen)) {
                entered = true;
                throw new IOException("失败");
            } catch (Exception e) {
                observations.add(entered + ":" + e.getMessage() + ":" + e.getSuppressed()[0].getMessage());
            }
        }
        test(15, observations, List.of("false:失败:关闭 A 失败","true:失败:关闭 A 失败"));
        List<? extends Integer> src=List.of(8);List<? super Number> dst=new ArrayList<Object>();dst.add(src.get(0));test(16,dst.get(0),8);
        var stack=new ArrayDeque<Integer>();ChapterWitness.visit(new ChapterWitness.Tree(6,new ChapterWitness.Tree(9,null,null),new ChapterWitness.Tree(2,null,null)),stack);
        test(17,List.of(stack.removeLast(),stack.removeLast()),List.of(9,6));
        var v=new BigDecimal("0.005");test(18,v.setScale(2,RoundingMode.HALF_UP).add(v.setScale(2,RoundingMode.HALF_UP))+"/"+v.add(v).setScale(2,RoundingMode.HALF_UP),"0.02/0.01");
        // 19: driver reuses the course parser with missing closing token.
        String xml="<group><template><group><task/></group></template></group>";var factory=javax.xml.parsers.DocumentBuilderFactory.newInstance();var doc=factory.newDocumentBuilder().parse(new org.xml.sax.InputSource(new StringReader(xml)));
        var t=doc.getElementsByTagName("task").item(0);test(20,ChapterWitness.countTasks(xml)+"/"+(t.getParentNode()==doc.getDocumentElement()),"1/false");
        test(21,(5+9)/2+","+(5*3+9)/4,"7,6");int balance=6,left=balance,right=balance;balance=left+2;balance=right-1;test(22,balance+","+(6+2-1),"5,7");
        var queue=new ArrayBlockingQueue<Integer>(2);queue.put(1);queue.put(2);test(23,queue.offer(3,50,TimeUnit.MILLISECONDS),false);
        var host=InetAddress.getLoopbackAddress();try(var listener=new ServerSocket(0,2,host);var client=new Socket(host,listener.getLocalPort());var server=listener.accept()){
            listener.close();server.setSoTimeout(2000);client.getOutputStream().write(37);int data=server.getInputStream().read();try {listener.accept();throw new AssertionError();}catch(SocketException e){test(24,data,37);}
        }
        int next=12;int staged=40;boolean valid=!"".isBlank();if(valid)next=staged;test(25,next,12);
        try{OpenWitness.class.getMethod("log",String.class);throw new AssertionError();}catch(NoSuchMethodException e){test(26,OpenWitness.class.getMethod("log",int.class).isAnnotationPresent(Visible.class),true);}
        test(27,choose("AB")+choose("Z"),"12");
    }
    @java.lang.annotation.Retention(java.lang.annotation.RetentionPolicy.RUNTIME) @interface Visible{}
    @Visible public static void log(int value){}
    static String choose(Object x){return switch(x){case String s when s.length()>=2 -> "1";case String s -> "2";default -> "3";};}
}
