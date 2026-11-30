const challenges = [
  {
    "section": "Fundamentals",
    "title": "Trail registration",
    "kind": "Guided",
    "lesson": "Scanner reads tokens with next() and numbers with nextInt(). Strings can be joined with +.",
    "task": "Read a trail name (one word) and a group size. Print the name followed by a colon, a space, and the group size.",
    "starter": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        String trail = input.next();\n        int group = /* TODO */ 0;\n        System.out.println(/* TODO */ \"\");\n    }\n}",
    "solution": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        String trail = input.next();\n        int group = input.nextInt();\n        System.out.println(trail + \": \" + group);\n    }\n}",
    "tests": [
      {
        "label": "Reads a trail and group",
        "input": "Ridge 4",
        "expected": "Ridge: 4"
      },
      {
        "label": "Handles different input",
        "input": "Creek 12",
        "expected": "Creek: 12"
      }
    ],
    "checks": [
      {
        "label": "Read an integer",
        "pattern": "\\.nextInt\\s*\\("
      },
      {
        "label": "Use console output",
        "pattern": "System\\.out\\.println"
      }
    ]
  },
  {
    "section": "Fundamentals",
    "title": "Museum tickets",
    "kind": "Debugging",
    "lesson": "An algorithm is a sequence of steps. Integer arithmetic follows operator precedence.",
    "task": "Read the number of adults and children. Adult tickets cost 9 and child tickets cost 4. Print the total as an integer.",
    "starter": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        int adults = input.nextInt();\n        int children = input.nextInt();\n        int cost = adults + children * 9;\n        System.out.println(cost)\n    }\n}",
    "solution": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        int adults = input.nextInt();\n        int children = input.nextInt();\n        int cost = adults * 9 + children * 4;\n        System.out.println(cost);\n    }\n}",
    "tests": [
      {
        "label": "Mixed group",
        "input": "2 3",
        "expected": "30"
      },
      {
        "label": "No adults",
        "input": "0 4",
        "expected": "16"
      },
      {
        "label": "No children",
        "input": "5 0",
        "expected": "45"
      }
    ],
    "checks": []
  },
  {
    "section": "Loops",
    "title": "Locker labels",
    "kind": "Guided",
    "lesson": "A for loop has an initializer, condition, and update. Trace the counter before each iteration.",
    "task": "Read a positive locker count. Print the even locker numbers from 2 through that count, one per line.",
    "starter": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        int count = input.nextInt();\n        for (int locker = 2; locker < 2; locker++) {\n            System.out.println(locker);\n        }\n    }\n}",
    "solution": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        int count = input.nextInt();\n        for (int locker = 2; locker <= count; locker += 2) {\n            System.out.println(locker);\n        }\n    }\n}",
    "tests": [
      {
        "label": "Odd upper bound",
        "input": "7",
        "expected": "2\n4\n6"
      },
      {
        "label": "Even upper bound",
        "input": "4",
        "expected": "2\n4"
      },
      {
        "label": "No even lockers",
        "input": "1",
        "expected": ""
      }
    ],
    "checks": [
      {
        "label": "Use a for loop",
        "pattern": "\\bfor\\s*\\("
      }
    ]
  },
  {
    "section": "Loops",
    "title": "Checkpoint log",
    "kind": "Debugging",
    "lesson": "A sentinel ends repetition. continue skips the rest of an iteration; break exits the loop.",
    "task": "Read integers until -1. Ignore zero and negative values other than -1. Print each positive value on its own line.",
    "starter": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        while (input.hasNextInt()) {\n            int checkpoint = input.nextInt();\n            if (checkpoint == -1) continue;\n            if (checkpoint <= 0) break;\n            System.out.println(checkpoint);\n        }\n    }\n}",
    "solution": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        while (input.hasNextInt()) {\n            int checkpoint = input.nextInt();\n            if (checkpoint == -1) break;\n            if (checkpoint <= 0) continue;\n            System.out.println(checkpoint);\n        }\n    }\n}",
    "tests": [
      {
        "label": "Skip invalid entries",
        "input": "3 0 -4 8 -1 10",
        "expected": "3\n8"
      },
      {
        "label": "Stop immediately",
        "input": "-1 5",
        "expected": ""
      },
      {
        "label": "Only valid entries",
        "input": "2 9 -1",
        "expected": "2\n9"
      }
    ],
    "checks": [
      {
        "label": "Use a while loop",
        "pattern": "\\bwhile\\s*\\("
      },
      {
        "label": "Use break",
        "pattern": "\\bbreak\\s*;"
      },
      {
        "label": "Use continue",
        "pattern": "\\bcontinue\\s*;"
      }
    ]
  },
  {
    "section": "Loops",
    "title": "Tile pattern",
    "kind": "Independent",
    "lesson": "Nested loops repeat an inner operation for each outer iteration.",
    "task": "Read rows and columns (positive integers). Print a rectangle of # characters, with no spaces.",
    "starter": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        int rows = input.nextInt();\n        int columns = input.nextInt();\n        // TODO: draw the rectangle.\n    }\n}",
    "solution": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        int rows = input.nextInt();\n        int columns = input.nextInt();\n        for (int row = 0; row < rows; row++) {\n            for (int col = 0; col < columns; col++) {\n                System.out.print(\"#\");\n            }\n            System.out.println();\n        }\n    }\n}",
    "tests": [
      {
        "label": "Rectangle",
        "input": "2 3",
        "expected": "###\n###"
      },
      {
        "label": "Single column",
        "input": "3 1",
        "expected": "#\n#\n#"
      },
      {
        "label": "Single tile",
        "input": "1 1",
        "expected": "#"
      }
    ],
    "checks": [
      {
        "label": "Use nested for loops",
        "pattern": "\\bfor\\s*\\([\\s\\S]*?\\bfor\\s*\\("
      }
    ]
  },
  {
    "section": "Arrays",
    "title": "Library returns",
    "kind": "Guided",
    "lesson": "Arrays store elements of one type. An enhanced for loop visits each value without an explicit index.",
    "task": "Read four integers into an array, then count how many are greater than zero. Print the count.",
    "starter": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        int[] returns = new int[4];\n        for (int i = 0; i < returns.length; i++) {\n            returns[i] = input.nextInt();\n        }\n        int count = 0;\n        // TODO: use an enhanced for loop to count positive values.\n        System.out.println(count);\n    }\n}",
    "solution": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        int[] returns = new int[4];\n        for (int i = 0; i < returns.length; i++) {\n            returns[i] = input.nextInt();\n        }\n        int count = 0;\n        for (int value : returns) {\n            if (value > 0) count++;\n        }\n        System.out.println(count);\n    }\n}",
    "tests": [
      {
        "label": "Mixed values",
        "input": "5 0 -2 3",
        "expected": "2"
      },
      {
        "label": "No positives",
        "input": "0 -1 -2 0",
        "expected": "0"
      },
      {
        "label": "All positive",
        "input": "1 2 3 4",
        "expected": "4"
      }
    ],
    "checks": [
      {
        "label": "Declare an integer array",
        "pattern": "int\\s*\\[\\s*\\]"
      },
      {
        "label": "Use enhanced for",
        "pattern": "for\\s*\\([^;]*:"
      }
    ]
  },
  {
    "section": "Arrays",
    "title": "Reverse the route",
    "kind": "Debugging",
    "lesson": "Valid indices run from zero to length minus one. Use an index loop when order matters.",
    "task": "Read three location names and print them in reverse order, one per line.",
    "starter": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        String[] route = new String[3];\n        for (int i = 0; i < route.length; i++) {\n            route[i] = input.next();\n        }\n        for (int i = route.length; i >= 0; i++) {\n            System.out.println(route[i]);\n        }\n    }\n}",
    "solution": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        String[] route = new String[3];\n        for (int i = 0; i < route.length; i++) {\n            route[i] = input.next();\n        }\n        for (int i = route.length - 1; i >= 0; i--) {\n            System.out.println(route[i]);\n        }\n    }\n}",
    "tests": [
      {
        "label": "Reverse locations",
        "input": "Park Lake Hill",
        "expected": "Hill\nLake\nPark"
      },
      {
        "label": "Different names",
        "input": "East West North",
        "expected": "North\nWest\nEast"
      }
    ],
    "checks": [
      {
        "label": "Use array length",
        "pattern": "\\.length\\b"
      }
    ]
  },
  {
    "section": "Methods",
    "title": "Parking fee",
    "kind": "Independent",
    "lesson": "A static method can be called from main without an object. Parameters provide input; return provides a result.",
    "task": "Implement fee(int hours): the first hour costs 3; each additional hour costs 2. Zero hours costs 0. Do not change main.",
    "starter": "import java.util.Scanner;\npublic class Main {\n    public static int fee(int hours) {\n        // TODO\n        return 0;\n    }\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        System.out.println(fee(input.nextInt()));\n    }\n}",
    "solution": "import java.util.Scanner;\npublic class Main {\n    public static int fee(int hours) {\n        if (hours == 0) return 0;\n        return 3 + (hours - 1) * 2;\n    }\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        System.out.println(fee(input.nextInt()));\n    }\n}",
    "tests": [
      {
        "label": "First hour",
        "input": "1",
        "expected": "3"
      },
      {
        "label": "Several hours",
        "input": "4",
        "expected": "9"
      },
      {
        "label": "Zero hours",
        "input": "0",
        "expected": "0"
      }
    ],
    "checks": [
      {
        "label": "Declare required method",
        "pattern": "static\\s+int\\s+fee\\s*\\(\\s*int"
      }
    ]
  },
  {
    "section": "Classes and objects",
    "title": "Garden plots",
    "kind": "Guided",
    "lesson": "An instance variable belongs to an object. A constructor initializes it; this distinguishes a field from a parameter.",
    "task": "Complete Plot so each object stores its own crop name and returns it from getCrop().",
    "starter": "import java.util.Scanner;\nclass Plot {\n    private String crop;\n    public Plot(String crop) {\n        // TODO: initialize the field\n    }\n    public String getCrop() {\n        return \"\";\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        Plot first = new Plot(input.next());\n        Plot second = new Plot(input.next());\n        System.out.println(first.getCrop());\n        System.out.println(second.getCrop());\n    }\n}",
    "solution": "import java.util.Scanner;\nclass Plot {\n    private String crop;\n    public Plot(String crop) {\n        this.crop = crop;\n    }\n    public String getCrop() {\n        return crop;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        Plot first = new Plot(input.next());\n        Plot second = new Plot(input.next());\n        System.out.println(first.getCrop());\n        System.out.println(second.getCrop());\n    }\n}",
    "tests": [
      {
        "label": "Separate instance values",
        "input": "Corn Beans",
        "expected": "Corn\nBeans"
      },
      {
        "label": "Different crops",
        "input": "Kale Mint",
        "expected": "Kale\nMint"
      }
    ],
    "checks": [
      {
        "label": "Declare a private field",
        "pattern": "private\\s+String\\s+crop"
      },
      {
        "label": "Use this",
        "pattern": "\\bthis\\.crop"
      }
    ]
  },
  {
    "section": "Classes and objects",
    "title": "Loan counter",
    "kind": "Debugging",
    "lesson": "Static fields are shared across instances. Instance fields are independent.",
    "task": "Each new Loan object should increase a shared counter by one. The output is the number of objects created.",
    "starter": "import java.util.Scanner;\nclass Loan {\n    private int count = 0;\n    public Loan() { count++; }\n    public static int getCount() { return count; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        int quantity = input.nextInt();\n        for (int i = 0; i < quantity; i++) new Loan();\n        System.out.println(Loan.getCount());\n    }\n}",
    "solution": "import java.util.Scanner;\nclass Loan {\n    private static int count = 0;\n    public Loan() { count++; }\n    public static int getCount() { return count; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        int quantity = input.nextInt();\n        for (int i = 0; i < quantity; i++) new Loan();\n        System.out.println(Loan.getCount());\n    }\n}",
    "tests": [
      {
        "label": "Three objects",
        "input": "3",
        "expected": "3"
      },
      {
        "label": "No objects",
        "input": "0",
        "expected": "0"
      },
      {
        "label": "One object",
        "input": "1",
        "expected": "1"
      }
    ],
    "checks": [
      {
        "label": "Shared field",
        "pattern": "static\\s+int\\s+count"
      }
    ]
  },
  {
    "section": "Exceptions",
    "title": "Safe division",
    "kind": "Guided",
    "lesson": "A try block contains operations that might fail; catch handles a matching exception.",
    "task": "Read two integers. Print their integer quotient or Invalid divisor if division by zero occurs. Use try/catch.",
    "starter": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        int seats = input.nextInt();\n        int groups = input.nextInt();\n        // TODO: handle division by zero\n        System.out.println(seats / groups);\n    }\n}",
    "solution": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        int seats = input.nextInt();\n        int groups = input.nextInt();\n        try {\n            System.out.println(seats / groups);\n        } catch (ArithmeticException e) {\n            System.out.println(\"Invalid divisor\");\n        }\n    }\n}",
    "tests": [
      {
        "label": "Normal division",
        "input": "12 3",
        "expected": "4"
      },
      {
        "label": "Zero divisor",
        "input": "12 0",
        "expected": "Invalid divisor"
      },
      {
        "label": "Integer division",
        "input": "7 2",
        "expected": "3"
      }
    ],
    "checks": [
      {
        "label": "Use try",
        "pattern": "\\btry\\s*\\{"
      },
      {
        "label": "Catch arithmetic exception",
        "pattern": "catch\\s*\\(\\s*ArithmeticException"
      }
    ]
  },
  {
    "section": "File I/O",
    "title": "Supply receipt",
    "kind": "Independent",
    "lesson": "PrintWriter writes text; close it before reading. Scanner can read from a File. Use a virtual file in /files for browser practice.",
    "task": "Read a supply name and quantity from input. Write them on separate lines to /files/lab-receipt.txt. Close the writer, open the file with Scanner, and print each line as read.",
    "starter": "import java.io.*;\nimport java.util.Scanner;\npublic class Main {\n    public static void main(String[] args) throws FileNotFoundException {\n        Scanner input = new Scanner(System.in);\n        String supply = input.next();\n        int quantity = input.nextInt();\n        File receipt = new File(\"/files/lab-receipt.txt\");\n        // TODO: write and read the receipt.\n    }\n}",
    "solution": "import java.io.*;\nimport java.util.Scanner;\npublic class Main {\n    public static void main(String[] args) throws FileNotFoundException {\n        Scanner input = new Scanner(System.in);\n        String supply = input.next();\n        int quantity = input.nextInt();\n        File receipt = new File(\"/files/lab-receipt.txt\");\n        PrintWriter writer = new PrintWriter(receipt);\n        writer.println(supply);\n        writer.println(quantity);\n        writer.close();\n        Scanner reader = new Scanner(receipt);\n        while (reader.hasNextLine()) {\n            System.out.println(reader.nextLine());\n        }\n        reader.close();\n    }\n}",
    "tests": [
      {
        "label": "Write and read a receipt",
        "input": "Pens 8",
        "expected": "Pens\n8"
      },
      {
        "label": "Different receipt",
        "input": "Paper 20",
        "expected": "Paper\n20"
      }
    ],
    "checks": [
      {
        "label": "Create a writer",
        "pattern": "new\\s+PrintWriter\\s*\\("
      },
      {
        "label": "Create a file reader",
        "pattern": "new\\s+Scanner\\s*\\(\\s*receipt\\s*\\)"
      },
      {
        "label": "Read lines",
        "pattern": "\\.nextLine\\s*\\("
      },
      {
        "label": "Close a stream",
        "pattern": "\\.close\\s*\\("
      }
    ]
  }
];
