class Student {


    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {

        if (!name || name.trim() === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.name = name;

        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    set grade1(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("الدرجه يجب ان تكون رقما من 0 الي 100");
        }
        this.#grade1 = Number(value);
    }

    set grade2(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("الدرجه يجب ان تكون رقما من 0 الي 100");
        }
        this.#grade2 = Number(value);
    }

    set grade3(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("الدرجه يجب ان تكون رقما من 0 الي 100");
        }
        this.#grade3 = Number(value);
    }

    set attendance(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("الدرجه يجب ان تكون رقما من 0 الي 100");
        }
        this.#attendance = Number(value);
    }

    get average() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}
// مصفوفة لحفظ الطلاب
let studentsList = [];

// الإمساك بعناصر الصفحة
let studentName = document.getElementById("studentName");
let grade1 = document.getElementById("grade1");
let grade2 = document.getElementById("grade2");
let grade3 = document.getElementById("grade3");
let attendance = document.getElementById("attendance");

let addStudent = document.getElementById("addStudent");
let graceBtn = document.getElementById("graceBtn");
let errorBox = document.getElementById("errorBox");
let studentsBox = document.getElementById("studentsBox");
let reportBox = document.getElementById("reportBox");

// زر إضافة طالب
addStudent.onclick = function () {

    try {

        // إنشاء كائن جديد
        let student = new Student(
            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        // إضافة الطالب للمصفوفة
        studentsList.push(student);

        // عرض الطالب على الشاشة
        studentsBox.innerHTML = studentsList.map((student, index) => `
            <div class="alert alert-info">
                ${index + 1} - ${student.name}
            </div>
        `).join("");

        // مسح رسائل الخطأ
        errorBox.innerHTML = "";

        // تفريغ الحقول
        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

    }

    catch (error) {

        // عرض رسالة الخطأ على الشاشة
        errorBox.innerHTML = `
            <div class="alert alert-danger">
                ${error.message}
            </div>
        `;

    }

};
graceBtn.onclick = function () {

    // استخراج الطلاب المتعثرين
    let strugglingStudents = studentsList.filter(student =>
        student.average >= 40 && student.average <= 49
    );

    // إضافة 5 درجات رأفة
    let updatedStudents = strugglingStudents.map(student => {
        return {
            name: student.name,
            newAverage: student.average + 5
        };
    });

    // حساب المتوسط العام
    let total = updatedStudents.reduce((sum, student) => {
        return sum + student.newAverage;
    }, 0);

    let generalAverage = 0;

    if (updatedStudents.length > 0) {
        generalAverage = total / updatedStudents.length;
    }

    // عرض التقرير
    if (updatedStudents.length === 0) {

        reportBox.innerHTML = `
            <div class="alert alert-warning">
                لا يوجد طلاب متعثرون.
            </div>
        `;

    } else {

        reportBox.innerHTML = `
            <div class="alert alert-success">
                <h4>تقرير لجنة الرأفة</h4>

                <p>
                    عدد الطلاب المتعثرين:
                    ${updatedStudents.length}
                </p>

                <h5>أسماء الطلاب ومتوسطاتهم بعد الرأفة:</h5>

                ${updatedStudents.map(student => `
                    <p>
                        اسم الطالب: ${student.name}
                        <br>
                        المتوسط الجديد: ${student.newAverage.toFixed(2)}
                    </p>
                `).join("")}

                <hr>

                <h5>
                    المتوسط العام بعد الرأفة:
                    ${generalAverage.toFixed(2)}
                </h5>
            </div>
        `;
    }

};