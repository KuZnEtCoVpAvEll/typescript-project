enum StudentStatus {
    Active = "Active",
    Academic_Leave = "Academic_Leave",
    Graduated = "Graduated",
    Expelled = "Expelled"
}

enum CourseType {
    Mandatory = "Mandatory",
    Optional = "Optional",
    Special = "Special"
}

enum Semester {
    First = "First",
    Second = "Second"
}

enum GradeValue {
    Excellent = 5,
    Good = 4,
    Satisfactory = 3,
    Unsatisfactory = 2
}

enum Faculty {
    Computer_Science = "Computer_Science",
    Economics = "Economics",
    Law = "Law",
    Engineering = "Engineering"
}

// Інтерфейси
interface Student {
    id: number;
    fullName: string;
    faculty: Faculty;
    year: number;
    status: StudentStatus;
    enrollmentDate: Date;
    groupNumber: string;
}

interface Course {
    id: number;
    name: string;
    type: CourseType;
    credits: number;
    semester: Semester;
    faculty: Faculty;
    maxStudents: number;
}

interface Grade {
    studentId: number;
    courseId: number;
    grade: GradeValue;
    date: Date;
    semester: Semester;
}

// Клас UniversityManagementSystem
class UniversityManagementSystem {
    private students: Student[] = [];
    private courses: Course[] = [];
    private grades: Grade[] = [];
    private nextStudentId: number = 1;

    // Зареєструвати студента
    enrollStudent(studentData: Omit<Student, "id">): Student {
        const newStudent: Student = { id: this.nextStudentId++, ...studentData };
        this.students.push(newStudent);
        return newStudent;
    }

    // Зареєструвати студента на курс
    registerForCourse(studentId: number, courseId: number): void {
        const student = this.students.find(s => s.id === studentId);
        const course = this.courses.find(c => c.id === courseId);
        if (!student || !course) throw new Error("Студент або курс не знайдено");
        if (student.faculty !== course.faculty) throw new Error("Факультет студента не відповідає курсу");
        const enrolledCount = this.grades.filter(g => g.courseId === courseId).length;
        if (enrolledCount >= course.maxStudents) throw new Error("Курс заповнений");
        // Додаємо студенту "пусту" оцінку для реєстрації
        this.grades.push({ studentId, courseId, grade: GradeValue.Satisfactory, date: new Date(), semester: course.semester });
    }

    // Встановити оцінку студенту
    setGrade(studentId: number, courseId: number, grade: GradeValue): void {
        const g = this.grades.find(g => g.studentId === studentId && g.courseId === courseId);
        if (!g) throw new Error("Студент не зареєстрований на курс");
        g.grade = grade;
        g.date = new Date();
    }

    // Оновити статус студента
    updateStudentStatus(studentId: number, newStatus: StudentStatus): void {
        const student = this.students.find(s => s.id === studentId);
        if (!student) throw new Error("Студент не знайдений");
        student.status = newStatus;
    }

    // Отримати студентів за факультетом
    getStudentsByFaculty(faculty: Faculty): Student[] {
        return this.students.filter(s => s.faculty === faculty);
    }

    // Отримати оцінки студента
    getStudentGrades(studentId: number): Grade[] {
        return this.grades.filter(g => g.studentId === studentId);
    }

    // Отримати доступні курси
    getAvailableCourses(faculty: Faculty, semester: Semester): Course[] {
        return this.courses.filter(c => c.faculty === faculty && c.semester === semester);
    }

    // Розрахунок середньої оцінки студента
    calculateAverageGrade(studentId: number): number {
        const studentGrades = this.getStudentGrades(studentId);
        if (studentGrades.length === 0) return 0;
        const sum = studentGrades.reduce((acc, g) => acc + g.grade, 0);
        return sum / studentGrades.length;
    }

    // Додати курс
    addCourse(course: Course): void {
        this.courses.push(course);
    }

    // Отримати список відмінників по факультету
    getTopStudents(faculty: Faculty): Student[] {
        return this.students
            .filter(s => s.faculty === faculty)
            .filter(s => this.calculateAverageGrade(s.id) >= GradeValue.Excellent);
    }
}

// Приклад використання
const ums = new UniversityManagementSystem();

// Додаємо курси
ums.addCourse({ id: 1, name: "Програмування", type: CourseType.Mandatory, credits: 5, semester: Semester.First, faculty: Faculty.Computer_Science, maxStudents: 30 });
ums.addCourse({ id: 2, name: "Економіка", type: CourseType.Mandatory, credits: 4, semester: Semester.First, faculty: Faculty.Economics, maxStudents: 25 });

// Додаємо студентів
const student1 = ums.enrollStudent({
    fullName: "Іван Іваненко",
    faculty: Faculty.Computer_Science,
    year: 1,
    status: StudentStatus.Active,
    enrollmentDate: new Date("2025-09-01"),
    groupNumber: "CS101"
});

const student2 = ums.enrollStudent({
    fullName: "Петро Петров",
    faculty: Faculty.Computer_Science,
    year: 1,
    status: StudentStatus.Active,
    enrollmentDate: new Date("2025-09-01"),
    groupNumber: "CS101"
});

// Реєстрація на курси
ums.registerForCourse(student1.id, 1);
ums.registerForCourse(student2.id, 1);

// Встановлення оцінок
ums.setGrade(student1.id, 1, GradeValue.Excellent);
ums.setGrade(student2.id, 1, GradeValue.Good);

// Вивід
console.log("Студенти CS факультету:", ums.getStudentsByFaculty(Faculty.Computer_Science));
console.log("Оцінки Івана:", ums.getStudentGrades(student1.id));
console.log("Середня оцінка Івана:", ums.calculateAverageGrade(student1.id));
console.log("Відмінники CS факультету:", ums.getTopStudents(Faculty.Computer_Science));
