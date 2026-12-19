import java.io.*;
import java.lang.annotation.*;
import java.lang.reflect.*;
import java.math.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.time.*;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.concurrent.*;
import java.util.stream.*;
import javax.xml.stream.*;

public class ChapterWitness {
    static void test(String id, Object actual, Object expected) {
        if (!Objects.equals(actual, expected)) throw new AssertionError(id + ": " + actual + " != " + expected);
        System.out.println(id + " " + actual);
    }
    static int mark(int n) { return n == 0 ? 1 : 2 * mark(n - 1); }
    static String unwind(int n) { return n == 0 ? "" : unwind(n - 1) + n; }
    static class Box { int n; Box(int n){this.n=n;} }
    static int alias(Box x, Box y) { x.n=9; x=new Box(1); return y.n; }
    static Box replace(Box x) { x=new Box(8); return x; }
    static class Ticket { static int count; int seq=++count; }
    static class Parent { String report(){return label();} String label(){return "A";} }
    static class Child extends Parent { @Override String label(){return "B";} }
    record BadTicket(int number,int seat){
        public boolean equals(Object o){return o instanceof BadTicket t && number==t.number;}
        public int hashCode(){return seat;}
    }
    interface Notify { String send(String m); }
    static String overdue(Notify n){return n.send("到期");}
    abstract static class Template { String run(){return "开"+step()+"关";} abstract String step(); }
    record Grid(int[] cells){}
    static class Resource implements AutoCloseable {
        Resource(boolean fail) throws Exception {if(fail)throw new Exception("openB");}
        public void close() throws Exception {throw new Exception("close");}
    }
    static class Node {String name;Node next;Node(String s,Node n){name=s;next=n;}}
    record Tree(int k, Tree l, Tree r){}
    static void visit(Tree t, Deque<Integer> stack){if(t==null)return;visit(t.l,stack);stack.push(t.k);visit(t.r,stack);}
    @Retention(RetentionPolicy.CLASS) @interface Tag{}
    @Tag public static void tagged(){throw new IllegalStateException();}
    static String match(Object x){return switch(x){case String s when s.length()>2 -> "long";case String s -> "string"; default -> "other";};}
    static int countTasks(String input) throws Exception {
        var r=XMLInputFactory.newFactory().createXMLStreamReader(new StringReader(input));
        var path=new ArrayDeque<String>();int count=0;
        while(r.hasNext()){int e=r.next();if(e==1){if("group".equals(path.peek())&&"task".equals(r.getLocalName()))count++;path.push(r.getLocalName());}else if(e==2)path.pop();}
        r.close();return count;
    }
    public static void main(String[] args) throws Exception {
        // Chapter 1 is exercised as real javac + java invocations by the independent driver.
        int boxes=5; boxes=8;test("2a","余"+(boxes%3)+1,"余21");
        int a=4,b=a; a=b+3; b=b+1; test("2b",a+","+b,"7,5");
        test("3a",(double)((5+8)/2),6.0);test("3b",((int)-2.75)*4+","+(int)(-2.75*4),"-8,-11");
        var in=new Scanner("4 east\nwest\n");in.nextInt();test("4a",in.nextLine()+"|"+in.nextLine()," east|west");
        in=new Scanner("  \n\nX\n");test("4b",List.of(in.nextLine().length(),in.nextLine().length(),in.nextLine().length()),List.of(2,0,1));
        int distinguishing=0;boolean[] members={true,true,false,false};int[] quantities={1,2,1,2},prices={29,30,29,30};
        for(int i=0;i<4;i++)if(((quantities[i]>=2||members[i])&&prices[i]>=30)!=(members[i]||quantities[i]>=2&&prices[i]>=30))distinguishing|=1<<i;
        test("5a",distinguishing,1);int n=0;test("5b",n==0||20/n>3,true);
        int seats=0;for(int row=1;row<=3;row++)for(int j=0;j<row;j++)seats++;test("6a",seats,6);
        int sum=0,idx;for(idx=1;idx<=6;idx++){if(idx==2)continue;if(idx==5)break;sum+=idx;}test("6b",sum+","+idx,"8,5");
        test("7a",List.of(mark(0),mark(1),mark(2),mark(3)),List.of(1,2,4,8)); test("7b",unwind(3),"123");
        int[] sorted={2,4,7,11,18,30};int lo=0,hi=6;for(int i=0;i<2;i++){int mid=(lo+hi)/2;if(sorted[mid]<8)lo=mid+1;else hi=mid;}
        test("8a",lo+","+hi,"2,3");int[][] u={{4},{8}},v=u.clone();v[0]=new int[]{7};v[1][0]=9;test("8b",u[0][0]+","+u[1][0],"4,9");
        test("9a","A😀B".substring(3,4),"B");String word="CODE";test("9b",word.substring(2,4)+word.substring(0,2),"DECO");
        Box x=new Box(4);int yn=alias(x,x);test("10a",x.n+","+yn,"9,9");x=new Box(2);Box y=x;x=replace(x);test("10b",x.n+","+y.n,"8,2");
        int[] given={30},inside=given.clone(),out=inside;given[0]=60;out[0]=70;test("11a",inside[0],70);
        Ticket first=new Ticket();new Ticket();test("11b",first.seq+","+Ticket.count,"1,2");
        var set=new HashSet<BadTicket>();set.add(new BadTicket(3,1));test("12a",set.contains(new BadTicket(3,2)),false);
        Parent child=new Child();test("12b",child.report(),"B");
        test("13a",overdue(m->"语音"+m),"语音到期");test("13b",new Template(){String step(){return "灯";}}.run(),"开灯关");
        int[] raw={6};var grid=new Grid(raw);raw[0]=1;test("14a",grid.cells()[0],1);
        String state="空闲";int hits=0;for(String target:List.of("停止","运行","停止")){
            if(state.equals("空闲")&&target.equals("运行")||state.equals("运行")&&target.equals("停止")){state=target;hits++;}
        }test("14b",state+hits,"停止2");
        try(var one=new Resource(false);var two=new Resource(true)){throw new AssertionError();}catch(Exception e){test("15a",e.getMessage()+"/"+e.getSuppressed()[0].getMessage(),"openB/close");}
        try(var one=new Resource(false)){}catch(Exception e){test("15b",e.getMessage()+"/"+e.getSuppressed().length,"close/0");}
        // 16a is a negative compilation witness in the driver.
        List<Integer> source=List.of(7);List<? super Number> dest=new ArrayList<Number>();dest.add(source.get(0));test("16b",dest.get(0),7);
        var stack=new ArrayDeque<Integer>();visit(new Tree(7,new Tree(3,null,new Tree(5,null,null)),new Tree(10,null,null)),stack);test("17a",stack.pop(),10);
        Node c=new Node("C",null),keep=new Node("B",c),head=new Node("A",keep);head.next=keep.next;test("17b",head.name+head.next.name+","+keep.name+keep.next.name,"AC,BC");
        var fee=new BigDecimal("0.014");test("18a",fee.setScale(2,RoundingMode.HALF_UP).multiply(BigDecimal.valueOf(3))+","+fee.multiply(BigDecimal.valueOf(3)).setScale(2,RoundingMode.HALF_UP),"0.03,0.04");
        var p=new BigDecimal("3.0");var q=new BigDecimal("3.00");test("18b",p.compareTo(q)+","+p.equals(q),"0,false");
        // 19a uses the complete course parser, exercised by the driver.
        long days=ChronoUnit.DAYS.between(LocalDate.of(2024,2,28),LocalDate.of(2024,3,1));test("19b",days+","+(days+1),"2,3");
        test("20a",countTasks("<group><task/><template><task/><task/></template><task/></group>"),2);
        var reader=new BufferedReader(new StringReader("A\n\nB"));test("20b",Arrays.asList(reader.readLine(),reader.readLine(),reader.readLine(),reader.readLine()),Arrays.asList("A","","B",null));
        test("21a",(18+24)/(2+4),7);var numbers=List.of(1,4,6,7);test("21b",numbers.stream().limit(2).filter(i->i%2==0).toList()+"/"+numbers.stream().filter(i->i%2==0).limit(2).toList(),"[4]/[4, 6]");
        var results=new TreeSet<Integer>();for(String order:List.of("aAbB","abAB","abBA","baAB","baBA","bBaA")){
            int balance=7,left=0,right=0;for(char op:order.toCharArray())switch(op){case 'a'->left=balance;case 'b'->right=balance;case 'A'->balance=left+1;case 'B'->balance=right+1;}results.add(balance);
        }test("22a",results,Set.of(8,9));
        var both=new CyclicBarrier(2);var pair=Executors.newFixedThreadPool(2);
        try{Callable<Boolean> enter=()->{synchronized(new Object()){both.await(3,TimeUnit.SECONDS);return true;}};var one=pair.submit(enter);var two=pair.submit(enter);test("22b",one.get()&&two.get(),true);}finally{pair.shutdownNow();}
        var pool=Executors.newSingleThreadExecutor();var queue=new ArrayBlockingQueue<Integer>(1);var ready=new CountDownLatch(1);
        try{var f=pool.submit(()->{queue.put(1);ready.countDown();queue.put(2);return 1;});if(!ready.await(3,TimeUnit.SECONDS))throw new AssertionError("producer did not start");var consumer=pool.submit(()->queue.take());
            try{f.get(180,TimeUnit.MILLISECONDS);throw new AssertionError();}catch(TimeoutException e){test("23a",queue.size()==1&&!consumer.isDone(),true);}
        }finally{pool.shutdownNow();}
        int[] negatives={-9,-3,-7,-5};test("23b",IntStream.of(negatives).reduce(0,Math::max)+","+IntStream.of(negatives).max().orElseThrow(),"0,-3");
        // 24a uses the actual two-socket lab, with A leaving before B sends.
        try(var rx=new DatagramSocket(0,InetAddress.getLoopbackAddress());var tx=new DatagramSocket(0,InetAddress.getLoopbackAddress())){
            rx.setSoTimeout(3000);var lengths=new ArrayList<Integer>();
            for(String s:List.of("abcdef","xy")){var data=s.getBytes(StandardCharsets.UTF_8);tx.send(new DatagramPacket(data,data.length,rx.getLocalAddress(),rx.getLocalPort()));
                var packet=new DatagramPacket(new byte[4],4);rx.receive(packet);lengths.add(packet.getLength());}
            test("24b",lengths,List.of(4,2));
        }
        var original=new HashMap<>(Map.of(2,"旧",8,"书"));int next=9;
        var staged=new HashMap<Integer,String>();boolean ok=true;for(int k:List.of(10,11,10)){if(staged.putIfAbsent(k,"新")!=null){ok=false;break;}}
        if(ok){original=staged;next=12;}test("25a",next,9);boolean mutantDetected=false;var broken=new HashMap<>(original);broken.put(2,"错误");
        mutantDetected=!Objects.equals(broken.get(2),original.get(2));test("25b",mutantDetected,true);
        Method method=ChapterWitness.class.getMethod("tagged");test("26a",method.getAnnotation(Tag.class)==null,true);
        try{method.invoke(null);throw new AssertionError();}catch(InvocationTargetException e){test("26b",e.getCause().getClass(),IllegalStateException.class);}
        test("27a",match(""),"string");try {match(null);throw new AssertionError();}catch(NullPointerException e){test("27b",true,true);}
    }
}
