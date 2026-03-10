import java.util.*;

// Question Class
class Question {
    int id;
    String question;
    String option1, option2, option3, option4;
    int answer;

    Question(int id, String q, String o1, String o2, String o3, String o4, int ans) {
        this.id = id;
        question = q;
        option1 = o1;
        option2 = o2;
        option3 = o3;
        option4 = o4;
        answer = ans;
    }

    void display() {
        System.out.println("\nQ" + id + ": " + question);
        System.out.println("1. " + option1);
        System.out.println("2. " + option2);
        System.out.println("3. " + option3);
        System.out.println("4. " + option4);
    }
}

public class QuizSystem {

    /* CO2: Using Linked List to store quiz questions */
    static LinkedList<Question> questionList = new LinkedList<>();

    /* CO3: Using Queue to manage quiz order (FIFO) */
    static Queue<Question> quizQueue = new LinkedList<>();

    /* CO3: Using Stack to store previously attempted questions (LIFO) */
    static Stack<Question> historyStack = new Stack<>();

    static int score = 0;

    // Add Questions to Linked List
    // Add Questions to Linked List
static void addQuestions() {

    questionList.add(new Question(1,"Java is a ____ language",
            "Programming","Markup","Machine","None",1));

    questionList.add(new Question(2,"Which data structure uses FIFO?",
            "Stack","Queue","Tree","Graph",2));

    questionList.add(new Question(3,"Which data structure uses LIFO?",
            "Stack","Queue","Array","Graph",1));

    questionList.add(new Question(4,"Binary Search works on",
            "Sorted Array","Linked List","Stack","Queue",1));

    questionList.add(new Question(5,"Which is not a linear data structure?",
            "Array","Stack","Queue","Tree",4));

    questionList.add(new Question(6,"Which language is used for Android development?",
            "Python","Java","C","HTML",2));

    questionList.add(new Question(7,"Which data structure is used for recursion?",
            "Queue","Stack","Array","Tree",2));

    questionList.add(new Question(8,"Which operation removes element from queue?",
            "Push","Pop","Dequeue","Insert",3));

    questionList.add(new Question(9,"Which search algorithm is faster?",
            "Linear Search","Binary Search","Bubble Sort","Selection Sort",2));

    questionList.add(new Question(10,"Which symbol is used for equality comparison in Java?",
            "=","==","!=","++",2));
}

    // Load Questions into Queue
    static void loadQuiz() {

        for(Question q : questionList) {
            quizQueue.add(q);
        }
    }

    // Start Quiz
    static void startQuiz() {

        Scanner sc = new Scanner(System.in);

        while(!quizQueue.isEmpty()) {

            Question q = quizQueue.poll();

            q.display();

            historyStack.push(q);

            System.out.print("Enter answer: ");
            int ans = sc.nextInt();

            if(ans == q.answer) {
                System.out.println("Correct Answer");
                score += 1;
            }
            else {
                System.out.println("Wrong Answer");
            }
        }

        System.out.println("\nQuiz Completed");
        System.out.println("Your Score = " + score);
    }

    /* CO1: Linear Search to find question by ID */
    static void searchQuestion(int id) {

        for(Question q : questionList) {

            if(q.id == id) {
                q.display();
                return;
            }
        }

        System.out.println("Question not found");
    }

    /* CO3: Stack used to review previous questions */
    static void reviewHistory() {

        System.out.println("\nPreviously Attempted Questions:");

        while(!historyStack.isEmpty()) {

            Question q = historyStack.pop();
            System.out.println("Question " + q.id + ": " + q.question);
        }
    }

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        addQuestions();

        int choice;

        do {

            System.out.println("\n===== QUIZ MANAGEMENT SYSTEM =====");
            System.out.println("1. Start Quiz");
            System.out.println("2. Search Question");
            System.out.println("3. Review Attempted Questions");
            System.out.println("4. Exit");

            System.out.print("Enter your choice: ");
            choice = sc.nextInt();

            if(choice == 1) {
                loadQuiz();
                startQuiz();
            }

            else if(choice == 2) {
                System.out.print("Enter Question ID: ");
                int id = sc.nextInt();
                searchQuestion(id);
            }

            else if(choice == 3) {
                reviewHistory();
            }

        } while(choice != 4);

        System.out.println("Program Ended");
    }
}