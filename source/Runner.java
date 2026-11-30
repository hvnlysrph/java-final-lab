package lab;
import java.io.*;
import java.net.*;
import java.nio.file.*;
import java.nio.charset.StandardCharsets;
import javax.tools.*;
import java.util.Comparator;

public class Runner {
  public static String run(String source, String input) {
    Path dir = null;
    PrintStream oldOut = System.out, oldErr = System.err;
    InputStream oldIn = System.in;
    ByteArrayOutputStream output = new ByteArrayOutputStream();
    String status = "OK";
    try {
      JavaCompiler compiler = ToolProvider.getSystemJavaCompiler();
      if (compiler == null) return "ERROR\nJava compiler unavailable in this runtime.";
      Path root = Paths.get("/files");
      if (!Files.isDirectory(root)) root = Paths.get(System.getProperty("java.io.tmpdir"));
      dir = Files.createTempDirectory(root, "java-lab-");
      Path file = dir.resolve("Main.java");
      Files.write(file, source.getBytes(StandardCharsets.UTF_8));
      int result = compiler.run(null, output, output, "-encoding", "UTF-8", "-d", dir.toString(), file.toString());
      if (result != 0) return "COMPILE\n" + output.toString("UTF-8").replace(dir.toString()+"/", "");
      output.reset();
      System.setOut(new PrintStream(output, true, "UTF-8"));
      System.setErr(System.out);
      System.setIn(new ByteArrayInputStream(input.getBytes(StandardCharsets.UTF_8)));
      try (URLClassLoader loader = new URLClassLoader(new URL[]{dir.toUri().toURL()}, Runner.class.getClassLoader())) {
        Class<?> main = Class.forName("Main", true, loader);
        main.getMethod("main", String[].class).invoke(null, (Object)new String[0]);
      }
    } catch (Throwable e) {
      status = "ERROR";
      Throwable cause = e instanceof java.lang.reflect.InvocationTargetException && e.getCause()!=null ? e.getCause() : e;
      cause.printStackTrace(new PrintStream(output));
    } finally {
      System.setOut(oldOut); System.setErr(oldErr); System.setIn(oldIn);
      if(dir != null) try(java.util.stream.Stream<Path> paths=Files.walk(dir)) { paths.sorted(Comparator.reverseOrder()).forEach(p -> {try {Files.deleteIfExists(p);} catch(IOException ignored) {}}); } catch(IOException ignored) {}
    }
    return status + "\n" + new String(output.toByteArray(), StandardCharsets.UTF_8);
  }
}
