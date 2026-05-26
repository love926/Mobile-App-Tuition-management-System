"use client";

import Link from "next/link";

import {
  useParams,
  useRouter,
} from "next/navigation";

import {
  useEffect,
  useState,
} from "react";

import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  CalendarDays,
  Users,
} from "lucide-react";

import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  doc,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

export default function AttendanceClassPage() {

  const router = useRouter();

  const params = useParams();

  const classId = params.id;

  const [students, setStudents] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(false);

  // DATE STATE

  const [
    selectedDate,
    setSelectedDate,
  ] = useState(
    new Date()
      .toISOString()
      .split("T")[0]
  );

  // FETCH STUDENTS

  useEffect(() => {

    const getStudents =
      async () => {

        try {

          const snapshot =
            await getDocs(
              collection(
                db,
                "classes",
                String(classId),
                "students"
              )
            );

          const data =
            snapshot.docs.map(
              (doc) => ({
                id: doc.id,
                ...doc.data(),

                attendanceStatus:
                  true,
              })
            );

          setStudents(data);

        } catch (error) {

          console.log(
            "Fetch Students Error:",
            error
          );
        }
      };

    getStudents();

  }, [classId]);

  // TOGGLE ATTENDANCE

  const toggleAttendance = (
    studentId: string
  ) => {

    setStudents((prev) =>
      prev.map((student) =>
        student.id === studentId
          ? {
              ...student,
              attendanceStatus:
                !student.attendanceStatus,
            }
          : student
      )
    );
  };

  // COUNTS

  const presentCount =
    students.filter(
      (s) => s.attendanceStatus
    ).length;

  const absentCount =
    students.filter(
      (s) => !s.attendanceStatus
    ).length;

  // SAVE ATTENDANCE

  const saveAttendance =
    async () => {

      try {

        if (!classId) {

          alert(
            "Class ID Missing 🚫"
          );

          return;
        }

        setLoading(true);

        // CHECK EXISTING ATTENDANCE

        const existingAttendance =
          await getDocs(
            collection(
              db,
              "classes",
              String(classId),
              "attendance"
            )
          );

        // SAME DATE CHECK

        const alreadyExists =
          existingAttendance.docs.some(
            (docItem: any) => {

              const data =
                docItem.data();

              return (
                data.date ===
                selectedDate
              );
            }
          );

        // STOP DUPLICATE

        if (alreadyExists) {

          alert(
            "Attendance already saved for this date 🚫"
          );

          setLoading(false);

          return;
        }

        // SAVE STUDENT ATTENDANCE

        for (const student of students) {

          const attendanceData = {

            studentId:
              student.id || "",

            studentName:
              student.fullName ||
              "",

            rollNumber:
              student.rollNumber ||
              "",

            phone:
              student.phone || "",

            status:
              student.attendanceStatus
                ? "Present"
                : "Absent",

            feeStatus:
              student.feeStatus ||
              "Paid",

            classId:
              String(classId),

            createdAt:
              Date.now(),

            date:
              selectedDate,
          };

          await addDoc(
            collection(
              db,
              "classes",
              String(classId),
              "attendance"
            ),
            attendanceData
          );

          // WHATSAPP LOG

          if (
            !student.attendanceStatus
          ) {

            console.log(
              "Send WhatsApp:",
              student.phone
            );
          }
        }

        // UPDATE CLASS

        await updateDoc(
          doc(
            db,
            "classes",
            String(classId)
          ),
          {
            present:
              presentCount,

            absent:
              absentCount,

            attendanceDate:
              selectedDate,

            updatedAt:
              Date.now(),
          }
        );

        alert(
          "Attendance Saved Successfully ✅"
        );

        // AUTO NEXT DATE

        const nextDate =
          new Date(
            selectedDate
          );

        nextDate.setDate(
          nextDate.getDate() + 1
        );

        const formattedNextDate =
          nextDate
            .toISOString()
            .split("T")[0];

        setSelectedDate(
          formattedNextDate
        );

        // RESET ALL TO PRESENT

        const resetStudents =
          students.map(
            (student) => ({
              ...student,
              attendanceStatus:
                true,
            })
          );

        setStudents(
          resetStudents
        );

        router.refresh();

      } catch (error: any) {

        console.log(
          "Attendance Error:",
          error
        );

        alert(
          error.message ||
            "Failed To Save Attendance 🚫"
        );

      } finally {

        setLoading(false);
      }
    };

  return (

    <div className="min-h-screen bg-[#eef5ff] pb-32 overflow-x-hidden">

      {/* HEADER */}

      <div
        className="
          bg-gradient-to-r
          from-indigo-700
          via-blue-600
          to-cyan-500
          p-4
          md:p-6
          text-white
          rounded-b-[35px]
          md:rounded-b-[45px]
          shadow-2xl
        "
      >

        {/* TOP */}

        <div
          className="
            flex
            flex-col
            lg:flex-row
            lg:items-center
            lg:justify-between
            gap-5
          "
        >

          {/* LEFT */}

          <div className="flex items-center gap-3 md:gap-4">

            {/* BACK */}

            <button
              onClick={() =>
                router.back()
              }
              className="
                min-w-[48px]
                w-12
                h-12
                md:w-14
                md:h-14
                rounded-2xl
                bg-white/15
                hover:bg-white/25
                transition-all
                flex
                items-center
                justify-center
                backdrop-blur-md
              "
            >

              <ArrowLeft />

            </button>

            {/* TITLE */}

            <div>

              <h1 className="text-2xl md:text-4xl font-black">

                Attendance

              </h1>

              <p className="text-white/80 mt-1 text-sm md:text-base">

                Mark student attendance beautifully

              </p>

            </div>
          </div>

          {/* TOTAL */}

          <div
            className="
              flex
              items-center
              gap-3
              bg-white/15
              px-4
              md:px-5
              py-3
              rounded-2xl
              backdrop-blur-md
              w-full
              lg:w-auto
              justify-center
            "
          >

            <Users />

            <div>

              <p className="text-sm text-white/70">

                Total Students

              </p>

              <h2 className="text-2xl font-black">

                {students.length}

              </h2>

            </div>
          </div>
        </div>

        {/* DATE */}

        <div className="mt-8">

          <label className="text-sm text-white/80 flex items-center gap-2">

            <CalendarDays size={18} />

            Attendance Date

          </label>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) =>
              setSelectedDate(
                e.target.value
              )
            }
            className="
              w-full
              mt-3
              bg-white
              text-black
              px-5
              py-4
              rounded-3xl
              outline-none
              shadow-xl
              text-base
              md:text-lg
              font-semibold
            "
          />
        </div>

        {/* COUNTS */}

        <div className="grid grid-cols-2 gap-4 md:gap-5 mt-8">

          {/* PRESENT */}

          <div
            className="
              bg-white/15
              rounded-[25px]
              md:rounded-[30px]
              p-5
              md:p-6
              text-center
              backdrop-blur-md
              border
              border-white/10
            "
          >

            <h1 className="text-3xl md:text-5xl font-black">

              {presentCount}

            </h1>

            <p className="text-white/80 mt-2 text-sm md:text-base">

              Present

            </p>

          </div>

          {/* ABSENT */}

          <div
            className="
              bg-white/15
              rounded-[25px]
              md:rounded-[30px]
              p-5
              md:p-6
              text-center
              backdrop-blur-md
              border
              border-white/10
            "
          >

            <h1 className="text-3xl md:text-5xl font-black">

              {absentCount}

            </h1>

            <p className="text-white/80 mt-2 text-sm md:text-base">

              Absent

            </p>

          </div>
        </div>
      </div>

      {/* CONTENT */}

      <div className="p-4 md:p-5">

        {/* FEATURE CARDS */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">

          {/* QUIZ CARD */}

          <Link
            href={`/dashboard/quiz/${params.id}`}
          >

            <div
              className="
                relative
                overflow-hidden
                rounded-[30px]
                md:rounded-[35px]
                bg-gradient-to-r
                from-indigo-700
                via-blue-600
                to-cyan-500
                p-5
                md:p-7
                shadow-2xl
                hover:scale-[1.02]
                transition-all
                duration-300
                cursor-pointer
              "
            >

              <div
                className="
                  absolute
                  top-[-40px]
                  right-[-40px]
                  w-44
                  h-44
                  bg-white/10
                  rounded-full
                "
              />

              <div className="relative z-10">

                <div className="flex items-center justify-between gap-3">

                  <div
                    className="
                      w-16
                      h-16
                      md:w-20
                      md:h-20
                      rounded-[24px]
                      md:rounded-[28px]
                      bg-white/15
                      backdrop-blur-xl
                      flex
                      items-center
                      justify-center
                      text-3xl
                      md:text-5xl
                      shadow-lg
                    "
                  >

                    📚

                  </div>

                  <div
                    className="
                      bg-white/15
                      px-4
                      py-2
                      rounded-2xl
                      text-xs
                      md:text-sm
                      font-bold
                      text-white
                    "
                  >

                    Quiz Panel

                  </div>
                </div>

                <h1
                  className="
                    text-white
                    text-2xl
                    md:text-4xl
                    font-black
                    mt-8
                  "
                >

                  Quiz Management

                </h1>

                <p
                  className="
                    text-white/80
                    mt-4
                    text-sm
                    md:text-lg
                    leading-relaxed
                  "
                >

                  Upload quizzes, manage marks,
                  calculate percentages &
                  track monthly performance 🚀

                </p>

                <button
                  className="
                    mt-7
                    bg-white
                    text-indigo-700
                    px-6
                    py-3
                    rounded-2xl
                    font-bold
                    shadow-xl
                    text-sm
                    md:text-base
                  "
                >

                  Open Quiz

                </button>

              </div>
            </div>

          </Link>

          {/* MONTHLY PERFORMANCE */}

          <Link
            href={`/dashboard/monthly-performance/${params.id}`}
          >

            <div
              className="
                relative
                overflow-hidden
                rounded-[30px]
                md:rounded-[35px]
                bg-gradient-to-r
                from-cyan-500
                via-blue-500
                to-indigo-700
                p-5
                md:p-7
                shadow-2xl
                hover:scale-[1.02]
                transition-all
                duration-300
                cursor-pointer
              "
            >

              <div
                className="
                  absolute
                  bottom-[-50px]
                  left-[-50px]
                  w-52
                  h-52
                  bg-white/10
                  rounded-full
                "
              />

              <div className="relative z-10">

                <div className="flex items-center justify-between gap-3">

                  <div
                    className="
                      w-16
                      h-16
                      md:w-20
                      md:h-20
                      rounded-[24px]
                      md:rounded-[28px]
                      bg-white/15
                      backdrop-blur-xl
                      flex
                      items-center
                      justify-center
                      text-3xl
                      md:text-5xl
                    "
                  >

                    📊

                  </div>

                  <div
                    className="
                      bg-white/15
                      px-4
                      py-2
                      rounded-2xl
                      text-xs
                      md:text-sm
                      font-bold
                      text-white
                    "
                  >

                    Reports

                  </div>
                </div>

                <h1
                  className="
                    text-white
                    text-2xl
                    md:text-4xl
                    font-black
                    mt-8
                  "
                >

                  Monthly Performance

                </h1>

                <p
                  className="
                    text-white/80
                    mt-4
                    text-sm
                    md:text-lg
                    leading-relaxed
                  "
                >

                  Manage homework,
                  discipline, remarks,
                  behavior & monthly
                  student reports 🔥

                </p>

                <button
                  className="
                    mt-7
                    bg-white
                    text-cyan-700
                    px-6
                    py-3
                    rounded-2xl
                    font-bold
                    shadow-xl
                    text-sm
                    md:text-base
                  "
                >

                  Open Reports

                </button>

              </div>
            </div>

          </Link>

        </div>

        {/* STUDENTS */}

        <div className="space-y-5">

          {students.length === 0 ? (

            <div
              className="
                bg-white
                rounded-[35px]
                p-8
                md:p-12
                text-center
                shadow-xl
              "
            >

              <h2 className="text-2xl md:text-3xl font-black text-gray-700">

                No Students Found

              </h2>

              <p className="text-gray-500 mt-3">

                Add students first 🚀

              </p>

            </div>

          ) : (

            students.map(
              (
                student,
                index
              ) => (

                <div
                  key={student.id}
                  className="
                    bg-white
                    rounded-[28px]
                    md:rounded-[35px]
                    p-4
                    md:p-5
                    shadow-md
                    hover:shadow-2xl
                    transition-all
                    border
                    border-gray-100
                  "
                >

                  <div
                    className="
                      flex
                      flex-col
                      xl:flex-row
                      xl:items-center
                      justify-between
                      gap-5
                    "
                  >

                    {/* LEFT */}

                    <div
                      className="
                        flex
                        items-start
                        sm:items-center
                        gap-4
                        md:gap-5
                      "
                    >

                      {/* NUMBER */}

                      <div
                        className="
                          min-w-[48px]
                          h-12
                          rounded-2xl
                          bg-indigo-100
                          text-indigo-700
                          flex
                          items-center
                          justify-center
                          font-black
                        "
                      >

                        {index + 1}

                      </div>

                      {/* IMAGE */}

                      <img
                        src="https://i.pravatar.cc/150"
                        className="
                          w-14
                          h-14
                          md:w-16
                          md:h-16
                          rounded-2xl
                          object-cover
                          border-4
                          border-indigo-100
                        "
                      />

                      {/* INFO */}

                      <div className="flex-1 min-w-0">

                        <h2
                          className="
                            text-lg
                            md:text-xl
                            font-black
                            text-gray-800
                            break-words
                          "
                        >

                          {student.fullName}

                        </h2>

                        <p className="text-sm text-gray-500 mt-1">

                          Roll #
                          {student.rollNumber}

                        </p>

                      </div>
                    </div>

                    {/* RIGHT */}

                    <div
                      className="
                        flex
                        flex-col
                        sm:flex-row
                        items-stretch
                        sm:items-center
                        gap-3
                        md:gap-4
                        w-full
                        xl:w-auto
                      "
                    >

                      {/* ATTENDANCE */}

                      <button
                        onClick={() =>
                          toggleAttendance(
                            student.id
                          )
                        }
                        className="
                          active:scale-95
                          transition-all
                          w-full
                          sm:w-auto
                        "
                      >

                        {student.attendanceStatus ? (

                          <div
                            className="
                              flex
                              items-center
                              justify-center
                              gap-2
                              bg-green-100
                              text-green-700
                              px-5
                              py-3
                              rounded-full
                              font-bold
                              shadow-sm
                              text-sm
                              md:text-base
                            "
                          >

                            <CheckCircle2
                              size={20}
                            />

                            Present

                          </div>

                        ) : (

                          <div
                            className="
                              flex
                              items-center
                              justify-center
                              gap-2
                              bg-red-100
                              text-red-700
                              px-5
                              py-3
                              rounded-full
                              font-bold
                              shadow-sm
                              text-sm
                              md:text-base
                            "
                          >

                            <XCircle
                              size={20}
                            />

                            Absent

                          </div>
                        )}
                      </button>

                      {/* FEE */}

                      <div
                        className={`
                          px-5
                          py-3
                          rounded-full
                          text-sm
                          font-bold
                          shadow-sm
                          text-center

                          ${
                            student.feeStatus ===
                            "Paid"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }
                        `}
                      >

                        {student.feeStatus ||
                          "Paid"}

                      </div>

                    </div>
                  </div>
                </div>
              )
            )
          )}
        </div>

        {/* SAVE BUTTON */}

        {students.length > 0 && (

          <button
            onClick={
              saveAttendance
            }
            disabled={loading}
            className="
              w-full
              mt-10
              bg-gradient-to-r
              from-indigo-700
              via-blue-600
              to-cyan-500
              py-4
              md:py-5
              rounded-[25px]
              md:rounded-[30px]
              text-white
              text-lg
              md:text-xl
              font-black
              shadow-2xl
              hover:scale-[1.01]
              active:scale-95
              transition-all
            "
          >

            {loading
              ? "Saving Attendance..."
              : "Confirm Attendance"}

          </button>
        )}
      </div>
    </div>
  );
}
