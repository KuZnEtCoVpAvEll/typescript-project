"use strict";
/* schedule.ts
   Реалізація: типи + масиви + функції для управління розкладом.
   Примітка: lessonId в reassignClassroom / cancelLesson означає індекс уроку в масиві `schedule`.
*/
/* ==== Масиви даних (прикладові дані) ==== */
const professors = [
    { id: 1, name: "Dr. Ivanov", department: "Math" },
    { id: 2, name: "Dr. Petrenko", department: "Physics" },
];
const classrooms = [
    { number: "A101", capacity: 30, hasProjector: true },
    { number: "B201", capacity: 20, hasProjector: false },
    { number: "C301", capacity: 50, hasProjector: true },
];
const courses = [
    { id: 1, name: "Calculus", type: "Lecture" },
    { id: 2, name: "Physics Lab", type: "Lab" },
    { id: 3, name: "Algorithms", type: "Seminar" },
];
const schedule = [
    // приклад існуючих занять
    { courseId: 1, professorId: 1, classroomNumber: "A101", dayOfWeek: "Monday", timeSlot: "8:30-10:00" },
    { courseId: 2, professorId: 2, classroomNumber: "B201", dayOfWeek: "Monday", timeSlot: "10:15-11:45" },
];
/* ==== Робота з масивами даних ==== */
/** Додає нового професора */
function addProfessor(professor) {
    // Перевірка на унікальний id
    if (professors.some(p => p.id === professor.id)) {
        console.warn(`Professor with id=${professor.id} already exists. Skipping add.`);
        return;
    }
    professors.push(professor);
}
/** Перевіряє, чи створює lesson конфлікт */
function validateLesson(lesson) {
    // 1) Конфлікт по професору: той самий професор має інше заняття в той самий день і слот
    const profConflict = schedule.find(s => s.professorId === lesson.professorId &&
        s.dayOfWeek === lesson.dayOfWeek &&
        s.timeSlot === lesson.timeSlot);
    if (profConflict) {
        return { type: "ProfessorConflict", lessonDetails: profConflict };
    }
    // 2) Конфлікт по аудиторії: та сама аудиторія за тим самим днем і слотом
    const roomConflict = schedule.find(s => s.classroomNumber === lesson.classroomNumber &&
        s.dayOfWeek === lesson.dayOfWeek &&
        s.timeSlot === lesson.timeSlot);
    if (roomConflict) {
        return { type: "ClassroomConflict", lessonDetails: roomConflict };
    }
    return null;
}
/** Додає lesson, якщо немає конфліктів. Повертає true якщо додано, false якщо є конфлікт */
function addLesson(lesson) {
    const conflict = validateLesson(lesson);
    if (conflict) {
        console.warn("Cannot add lesson due to conflict:", conflict);
        return false;
    }
    schedule.push(lesson);
    return true;
}
/* ==== Пошук та фільтрація ==== */
/** Повертає номери вільних аудиторій для вказаного слоту і дня */
function findAvailableClassrooms(timeSlot, dayOfWeek) {
    // Знайдемо всі аудиторії зайняті в цей слот
    const occupied = schedule
        .filter(s => s.dayOfWeek === dayOfWeek && s.timeSlot === timeSlot)
        .map(s => s.classroomNumber);
    // Повернути ті, що не в списку occupied
    return classrooms
        .map(c => c.number)
        .filter(num => !occupied.includes(num));
}
/** Повертає розклад для конкретного професора */
function getProfessorSchedule(professorId) {
    return schedule.filter(s => s.professorId === professorId);
}
/* ==== Аналіз та звіти ==== */
function getClassroomUtilization(classroomNumber) {
    const totalPossibleSlots = 5 * 5; // 5 днів * 5 слотів
    const used = schedule.filter(s => s.classroomNumber === classroomNumber).length;
    const percent = (used / totalPossibleSlots) * 100;
    return Math.round(percent * 100) / 100; // округляємо до 2 знаків
}
/** Визначає найпопулярніший CourseType (за кількістю курсів цього типу в масиві courses) */
function getMostPopularCourseType() {
    const counts = { Lecture: 0, Seminar: 0, Lab: 0, Practice: 0 };
    courses.forEach(c => {
        var _a;
        counts[c.type] = ((_a = counts[c.type]) !== null && _a !== void 0 ? _a : 0) + 1;
    });
    // Знаходимо максимум
    let best = "Lecture";
    let bestCount = -1;
    Object.keys(counts).forEach(k => {
        if (counts[k] > bestCount) {
            best = k;
            bestCount = counts[k];
        }
    });
    return best;
}
/* ==== Модифікація даних ==== */
function reassignClassroom(lessonId, newClassroomNumber) {
    if (lessonId < 0 || lessonId >= schedule.length) {
        console.warn("Invalid lessonId");
        return false;
    }
    const lesson = schedule[lessonId];
    const newLesson = Object.assign(Object.assign({}, lesson), { classroomNumber: newClassroomNumber });
    // Якщо конфлікт — відмовити
    const conflict = validateLesson(newLesson);
    if (conflict) {
        console.warn("Cannot reassign classroom due to conflict:", conflict);
        return false;
    }
    schedule[lessonId].classroomNumber = newClassroomNumber;
    return true;
}
/** Видаляє заняття з розкладу по його індексу (lessonId = індекс у масиві schedule) */
function cancelLesson(lessonId) {
    if (lessonId < 0 || lessonId >= schedule.length) {
        console.warn("Invalid lessonId for cancel");
        return;
    }
    schedule.splice(lessonId, 1);
}
/* ==== Простий набір тестових викликів ==== */
// Додаємо професора
addProfessor({ id: 3, name: "Dr. Kovalenko", department: "CS" });
// Пробуємо додати урок з конфліктом професора (Dr. Ivanov вже має Monday 8:30-10:00)
const newLesson1 = {
    courseId: 3,
    professorId: 1, // Dr. Ivanov
    classroomNumber: "C301",
    dayOfWeek: "Monday",
    timeSlot: "8:30-10:00"
};
console.log("Add lesson1 (should be conflict by professor):", addLesson(newLesson1)); // false
// Додаємо урок, якщо вільно
const newLesson2 = {
    courseId: 3,
    professorId: 3,
    classroomNumber: "C301",
    dayOfWeek: "Tuesday",
    timeSlot: "10:15-11:45"
};
console.log("Add lesson2 (should be true):", addLesson(newLesson2)); // true
console.log("Available rooms Monday 8:30-10:00:", findAvailableClassrooms("8:30-10:00", "Monday"));
console.log("Professor 1 schedule:", getProfessorSchedule(1));
console.log("Utilization A101 (%):", getClassroomUtilization("A101"));
console.log("Most popular course type:", getMostPopularCourseType());
console.log("Before reassign:", schedule[1]);
const reassignResult = reassignClassroom(1, "C301");
console.log("Reassign result:", reassignResult, "After reassign:", schedule[1]);
cancelLesson(1);
console.log("Schedule after cancel:", schedule);
