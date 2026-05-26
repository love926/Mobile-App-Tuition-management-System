"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
  useRouter,
} from "next/navigation";

import {
  ArrowLeft,
  CalendarDays,
  Sparkles,
  GraduationCap,
  Activity,
  Trophy,
} from "lucide-react";

import {
  collection,
  onSnapshot,
  addDoc,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

export default function MonthlyPerformancePage() {

  const params = useParams();

  const router = useRouter();

  const classId = params.id;

  const [students, setStudents] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(false);

  const [month, setMonth] =
    useState(
      new Date()
        .toISOString()
        .slice(0, 7)
    );

  // =========================================
  // LIVE FIREBASE DATABASE
  // =========================================

  useEffect(() => {

    const studentsRef =
      collection(
        db,
        "classes",
        String(classId),
        "students"
      );

    const attendanceRef =
      collection(
        db,
        "classes",
        String(classId),
        "attendance"
      );

    const unsubStudents =
      onSnapshot(
        studentsRef,
        (studentSnapshot) => {

          const unsubAttendance =
            onSnapshot(
              attendanceRef,
              (
                attendanceSnapshot
              ) => {

                const studentsData =
                  studentSnapshot.docs.map(
                    (
                      docSnap,
                      index
                    ) => {

                      const student =
                        docSnap.data();

                      // ATTENDANCE

                      const studentAttendance =
                        attendanceSnapshot.docs.filter(
                          (
                            attendanceDoc
                          ) => {

                            const attendance =
                              attendanceDoc.data();

                            return (
                              attendance.studentId ===
                              docSnap.id
                            );
                          }
                        );

                      const totalDays =
                        studentAttendance.length;

                      const presentDays =
                        studentAttendance.filter(
                          (item) =>
                            item.data()
                              .status ===
                            "Present"
                        ).length;

                      const attendancePercentage =
                        totalDays > 0
                          ? Math.round(
                              (
                                presentDays /
                                totalDays
                              ) * 100
                            )
                          : 0;

                      // QUIZ

                      const quizMarks =
                        student.quizMarks ||
                        0;

                      return {

                        id: docSnap.id,

                        rank:
                          index + 1,

                        ...student,

                        discipline:
                          "Excellent",

                        punctuality:
                          "Good",

                        homework:
                          "Completed",

                        behavior:
                          "Excellent",

                        participation:
                          "Active",

                        learningProgress:
                          "Improving",

                        remarks: "",

                        attendance:
                          `${attendancePercentage}%`,

                        quiz:
                          `${quizMarks}%`,
                      };
                    }
                  );

                setStudents(
                  studentsData
                );
              }
            );

          return () =>
            unsubAttendance();
        }
      );

    return () =>
      unsubStudents();

  }, [classId]);

  // =========================================
  // UPDATE FIELD
  // =========================================

  const updateField = (
    studentId: string,
    field: string,
    value: string
  ) => {

    setStudents((prev) =>
      prev.map((student) =>
        student.id === studentId
          ? {
              ...student,
              [field]: value,
            }
          : student
      )
    );
  };

  // =========================================
  // SAVE REPORTS
  // =========================================

  const saveReports =
    async () => {

      try {

        setLoading(true);

        for (const student of students) {

          await addDoc(
            collection(
              db,
              "classes",
              String(classId),
              "monthlyReports"
            ),

            {
              studentId:
                student.id,

              studentName:
                student.fullName,

              rollNumber:
                student.rollNumber,

              discipline:
                student.discipline,

              punctuality:
                student.punctuality,

              homework:
                student.homework,

              behavior:
                student.behavior,

              participation:
                student.participation,

              learningProgress:
                student.learningProgress,

              attendance:
                student.attendance,

              quiz:
                student.quiz,

              remarks:
                student.remarks,

              month,

              createdAt:
                Date.now(),
            }
          );
        }

        alert(
          "Reports Saved Successfully"
        );

      } catch (error) {

        console.log(error);

        alert(
          "Saving Failed 🚫"
        );

      } finally {

        setLoading(false);
      }
    };

  return (

    <div
      className="
        min-h-screen
        bg-[#0f172a]
        text-white
        overflow-x-hidden
        relative
        pb-32
      "
    >

      {/* BACKGROUND EFFECTS */}

      <div
        className="
          fixed
          top-[-200px]
          left-[-100px]
          w-[320px]
          md:w-[500px]
          h-[320px]
          md:h-[500px]
          bg-cyan-500/10
          blur-[120px]
          rounded-full
        "
      />

      <div
        className="
          fixed
          bottom-[-200px]
          right-[-100px]
          w-[320px]
          md:w-[500px]
          h-[320px]
          md:h-[500px]
          bg-violet-500/10
          blur-[120px]
          rounded-full
        "
      />

      {/* HEADER */}

      <div
        className="
          sticky
          top-0
          z-50
          backdrop-blur-3xl
          bg-[#0f172a]/80
          border-b
          border-[#1e293b]
          px-4
          md:px-6
          py-5
          md:py-6
        "
      >

        <div
          className="
            flex
            flex-col
            xl:flex-row
            xl:items-center
            xl:justify-between
            gap-5
          "
        >

          {/* LEFT */}

          <div
            className="
              flex
              items-start
              sm:items-center
              gap-3
              md:gap-5
              min-w-0
            "
          >

            <button
              onClick={() =>
                router.back()
              }
              className="
                min-w-[52px]
                w-13
                h-13
                md:w-16
                md:h-16
                rounded-[22px]
                md:rounded-[28px]
                bg-[#111827]
                border
                border-[#334155]
                flex
                items-center
                justify-center
                hover:scale-105
                transition-all
              "
            >

              <ArrowLeft size={22} />

            </button>

            <div className="min-w-0">

              <h1
                className="
                  text-2xl
                  sm:text-3xl
                  md:text-5xl
                  font-black
                  bg-gradient-to-r
                  from-cyan-400
                  via-blue-400
                  to-violet-500
                  text-transparent
                  bg-clip-text
                  break-words
                "
              >

                Monthly Reports

              </h1>

              <p
                className="
                  text-[#94a3b8]
                  mt-2
                  text-sm
                  md:text-lg
                "
              >

                Premium Student Analytics Dashboard

              </p>
            </div>
          </div>

          {/* MONTH */}

          <div
            className="
              flex
              items-center
              gap-3
              md:gap-4
              bg-[#111827]
              border
              border-[#334155]
              rounded-[20px]
              md:rounded-[26px]
              px-4
              md:px-6
              py-4
              w-full
              xl:w-auto
            "
          >

            <CalendarDays
              size={20}
              className="shrink-0"
            />

            <input
              type="month"
              value={month}
              onChange={(e) =>
                setMonth(
                  e.target.value
                )
              }
              className="
                bg-transparent
                outline-none
                text-sm
                md:text-lg
                w-full
              "
            />

          </div>
        </div>
      </div>

      {/* STATS */}

      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-3
          gap-5
          md:gap-6
          px-4
          md:px-6
          mt-8
        "
      >

        {/* CARD */}

        <div
          className="
            rounded-[30px]
            md:rounded-[40px]
            bg-gradient-to-br
            from-cyan-500
            to-blue-700
            p-6
            md:p-8
            shadow-[0_20px_80px_rgba(6,182,212,0.35)]
          "
        >

          <GraduationCap
            size={34}
            className="md:w-10 md:h-10"
          />

          <p
            className="
              text-white/80
              mt-5
              text-base
              md:text-lg
            "
          >

            Students

          </p>

          <h1
            className="
              text-5xl
              md:text-7xl
              font-black
              mt-3
            "
          >

            {students.length}

          </h1>

        </div>

        {/* CARD */}

        <div
          className="
            rounded-[30px]
            md:rounded-[40px]
            bg-gradient-to-br
            from-[#111827]
            to-[#1e293b]
            border
            border-[#334155]
            p-6
            md:p-8
          "
        >

          <Activity
            size={34}
            className="md:w-10 md:h-10"
          />

          <p
            className="
              text-[#94a3b8]
              mt-5
              text-base
              md:text-lg
            "
          >

            Database Status

          </p>

          <div className="flex items-center gap-4 mt-4">

            <div
              className="
                w-4
                h-4
                md:w-5
                md:h-5
                rounded-full
                bg-green-400
                animate-pulse
              "
            />

            <h1
              className="
                text-3xl
                md:text-4xl
                font-black
              "
            >

              LIVE

            </h1>
          </div>
        </div>

        {/* CARD */}

        <div
          className="
            rounded-[30px]
            md:rounded-[40px]
            bg-gradient-to-br
            from-[#111827]
            to-[#1e293b]
            border
            border-[#334155]
            p-6
            md:p-8
          "
        >

          <Trophy
            size={34}
            className="md:w-10 md:h-10"
          />

          <p
            className="
              text-[#94a3b8]
              mt-5
              text-base
              md:text-lg
            "
          >

            Reports

          </p>

          <h1
            className="
              text-5xl
              md:text-7xl
              font-black
              mt-4
            "
          >

            {students.length}

          </h1>
        </div>
      </div>

      {/* STUDENTS */}

      <div className="px-4 md:px-6 mt-10 space-y-8 md:space-y-10">

        {students.map(
          (
            student,
            index
          ) => (

            <div
              key={student.id}
              className="
                rounded-[30px]
                md:rounded-[45px]
                bg-gradient-to-br
                from-[#111827]
                to-[#1e293b]
                border
                border-[#334155]
                p-5
                md:p-8
                shadow-[0_20px_80px_rgba(0,0,0,0.35)]
              "
            >

              {/* TOP */}

              <div
                className="
                  flex
                  flex-col
                  xl:flex-row
                  xl:items-center
                  xl:justify-between
                  gap-8
                "
              >

                {/* LEFT */}

                <div
                  className="
                    flex
                    flex-col
                    sm:flex-row
                    sm:items-center
                    gap-5
                    md:gap-6
                  "
                >

                  {/* IMAGE */}

                  <div className="relative self-start">

                    <img
                      src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${student.fullName}`}
                      className="
                        w-24
                        h-24
                        md:w-28
                        md:h-28
                        rounded-[28px]
                        md:rounded-[35px]
                        bg-white
                        border
                        border-[#334155]
                      "
                    />

                    <div
                      className="
                        absolute
                        -bottom-2
                        -right-2
                        w-10
                        h-10
                        md:w-12
                        md:h-12
                        rounded-2xl
                        bg-gradient-to-r
                        from-cyan-400
                        to-blue-500
                        flex
                        items-center
                        justify-center
                        font-black
                        text-sm
                        md:text-base
                      "
                    >

                      {index + 1}

                    </div>
                  </div>

                  {/* INFO */}

                  <div className="min-w-0">

                    <h1
                      className="
                        text-2xl
                        md:text-4xl
                        font-black
                        break-words
                      "
                    >

                      {student.fullName}

                    </h1>

                    <p
                      className="
                        text-[#94a3b8]
                        mt-2
                        text-sm
                        md:text-lg
                      "
                    >

                      Roll #
                      {student.rollNumber}

                    </p>

                    {/* BADGES */}

                    <div className="flex gap-3 mt-5 flex-wrap">

                      <div
                        className="
                          px-4
                          md:px-6
                          py-3
                          rounded-2xl
                          bg-green-500/20
                          border
                          border-green-500/20
                          text-green-300
                          font-black
                          text-sm
                          md:text-base
                        "
                      >

                        Attendance:
                        {" "}
                        {student.attendance}

                      </div>

                      <div
                        className="
                          px-4
                          md:px-6
                          py-3
                          rounded-2xl
                          bg-violet-500/20
                          border
                          border-violet-500/20
                          text-violet-300
                          font-black
                          text-sm
                          md:text-base
                        "
                      >

                        Quiz:
                        {" "}
                        {student.quiz}

                      </div>
                    </div>
                  </div>
                </div>

                {/* LIVE */}

                <div
                  className="
                    flex
                    items-center
                    gap-3
                    px-5
                    py-4
                    rounded-2xl
                    bg-cyan-500/10
                    border
                    border-cyan-500/20
                    text-cyan-300
                    font-black
                    w-fit
                    text-sm
                    md:text-base
                  "
                >

                  <Sparkles size={18} />

                  LIVE

                </div>
              </div>

              {/* FORM */}

              <div
                className="
                  grid
                  grid-cols-1
                  md:grid-cols-2
                  xl:grid-cols-3
                  gap-5
                  mt-10
                "
              >

                {/* DISCIPLINE */}

                <div className="space-y-3">

                  <label
                    className="
                      text-[#94a3b8]
                      uppercase
                      tracking-wider
                      text-xs
                      md:text-sm
                      font-bold
                    "
                  >

                    Discipline

                  </label>

                  <select
                    value={student.discipline}
                    onChange={(e) =>
                      updateField(
                        student.id,
                        "discipline",
                        e.target.value
                      )
                    }
                    className="
                      h-14
                      md:h-16
                      px-4
                      md:px-5
                      rounded-2xl
                      bg-[#1e293b]
                      border
                      border-[#334155]
                      outline-none
                      text-sm
                      md:text-lg
                      font-semibold
                      w-full
                      text-white
                    "
                  >

                    <option>
                      Excellent
                    </option>

                    <option>
                      Good
                    </option>

                    <option>
                      Average
                    </option>

                    <option>
                      Poor
                    </option>

                  </select>
                </div>

                {/* PUNCTUALITY */}

                <div className="space-y-3">

                  <label
                    className="
                      text-[#94a3b8]
                      uppercase
                      tracking-wider
                      text-xs
                      md:text-sm
                      font-bold
                    "
                  >

                    Punctuality

                  </label>

                  <select
                    value={student.punctuality}
                    onChange={(e) =>
                      updateField(
                        student.id,
                        "punctuality",
                        e.target.value
                      )
                    }
                    className="
                      h-14
                      md:h-16
                      px-4
                      md:px-5
                      rounded-2xl
                      bg-[#1e293b]
                      border
                      border-[#334155]
                      outline-none
                      text-sm
                      md:text-lg
                      font-semibold
                      w-full
                      text-white
                    "
                  >

                    <option>
                      Excellent
                    </option>

                    <option>
                      Good
                    </option>

                    <option>
                      Late Often
                    </option>

                    <option>
                      Poor
                    </option>

                  </select>
                </div>

                {/* HOMEWORK */}

                <div className="space-y-3">

                  <label
                    className="
                      text-[#94a3b8]
                      uppercase
                      tracking-wider
                      text-xs
                      md:text-sm
                      font-bold
                    "
                  >

                    Homework

                  </label>

                  <select
                    value={student.homework}
                    onChange={(e) =>
                      updateField(
                        student.id,
                        "homework",
                        e.target.value
                      )
                    }
                    className="
                      h-14
                      md:h-16
                      px-4
                      md:px-5
                      rounded-2xl
                      bg-[#1e293b]
                      border
                      border-[#334155]
                      outline-none
                      text-sm
                      md:text-lg
                      font-semibold
                      w-full
                      text-white
                    "
                  >

                    <option>
                      Completed
                    </option>

                    <option>
                      Average
                    </option>

                    <option>
                      Incomplete
                    </option>

                  </select>
                </div>

                {/* LEARNING */}

                <div className="space-y-3">

                  <label
                    className="
                      text-[#94a3b8]
                      uppercase
                      tracking-wider
                      text-xs
                      md:text-sm
                      font-bold
                    "
                  >

                    Learning Progress

                  </label>

                  <select
                    value={student.learningProgress}
                    onChange={(e) =>
                      updateField(
                        student.id,
                        "learningProgress",
                        e.target.value
                      )
                    }
                    className="
                      h-14
                      md:h-16
                      px-4
                      md:px-5
                      rounded-2xl
                      bg-[#1e293b]
                      border
                      border-[#334155]
                      outline-none
                      text-sm
                      md:text-lg
                      font-semibold
                      w-full
                      text-white
                    "
                  >

                    <option>
                      Excellent
                    </option>

                    <option>
                      Improving
                    </option>

                    <option>
                      Average
                    </option>

                    <option>
                      Weak
                    </option>

                  </select>
                </div>

                {/* BEHAVIOR */}

                <div className="space-y-3">

                  <label
                    className="
                      text-[#94a3b8]
                      uppercase
                      tracking-wider
                      text-xs
                      md:text-sm
                      font-bold
                    "
                  >

                    Behavior

                  </label>

                  <select
                    value={student.behavior}
                    onChange={(e) =>
                      updateField(
                        student.id,
                        "behavior",
                        e.target.value
                      )
                    }
                    className="
                      h-14
                      md:h-16
                      px-4
                      md:px-5
                      rounded-2xl
                      bg-[#1e293b]
                      border
                      border-[#334155]
                      outline-none
                      text-sm
                      md:text-lg
                      font-semibold
                      w-full
                      text-white
                    "
                  >

                    <option>
                      Excellent
                    </option>

                    <option>
                      Good
                    </option>

                    <option>
                      Average
                    </option>

                    <option>
                      Poor
                    </option>

                  </select>
                </div>

                {/* PARTICIPATION */}

                <div className="space-y-3">

                  <label
                    className="
                      text-[#94a3b8]
                      uppercase
                      tracking-wider
                      text-xs
                      md:text-sm
                      font-bold
                    "
                  >

                    Participation

                  </label>

                  <select
                    value={student.participation}
                    onChange={(e) =>
                      updateField(
                        student.id,
                        "participation",
                        e.target.value
                      )
                    }
                    className="
                      h-14
                      md:h-16
                      px-4
                      md:px-5
                      rounded-2xl
                      bg-[#1e293b]
                      border
                      border-[#334155]
                      outline-none
                      text-sm
                      md:text-lg
                      font-semibold
                      w-full
                      text-white
                    "
                  >

                    <option>
                      Active
                    </option>

                    <option>
                      Normal
                    </option>

                    <option>
                      Weak
                    </option>

                  </select>
                </div>
              </div>

              {/* REMARKS */}

              <div className="mt-8 space-y-3">

                <label
                  className="
                    text-[#94a3b8]
                    uppercase
                    tracking-wider
                    text-xs
                    md:text-sm
                    font-bold
                  "
                >

                  Teacher Remarks

                </label>

                <textarea
                  placeholder="Write teacher remarks..."
                  value={student.remarks}
                  onChange={(e) =>
                    updateField(
                      student.id,
                      "remarks",
                      e.target.value
                    )
                  }
                  className="
                    w-full
                    bg-[#111827]
                    border
                    border-[#334155]
                    rounded-[25px]
                    md:rounded-[35px]
                    p-5
                    md:p-6
                    min-h-[140px]
                    md:min-h-[160px]
                    outline-none
                    text-sm
                    md:text-lg
                    placeholder:text-[#64748b]
                  "
                />

              </div>
            </div>
          )
        )}

        {/* SAVE BUTTON */}

        {students.length > 0 && (

          <button
            onClick={saveReports}
            disabled={loading}
            className="
              w-full
              mt-12
              py-5
              md:py-7
              rounded-[28px]
              md:rounded-[35px]
              bg-gradient-to-r
              from-cyan-500
              via-blue-500
              to-violet-600
              text-white
              text-xl
              md:text-3xl
              font-black
              shadow-[0_20px_80px_rgba(59,130,246,0.55)]
              hover:scale-[1.01]
              active:scale-95
              transition-all
            "
          >

            {loading
              ? "Saving Reports..."
              : "Save Monthly Reports"}

          </button>
        )}
      </div>
    </div>
  );
}
