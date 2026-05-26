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
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  where,
} from "firebase/firestore";

import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Trophy,
  GraduationCap,
  Phone,
  CalendarDays,
  Flame,
  Send,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from "recharts";

import { motion } from "framer-motion";

import { db } from "@/lib/firebase";

export default function StudentAttendancePage() {

  const params = useParams();

  const router = useRouter();

  const [student, setStudent] =
    useState<any>(null);

  const [attendance, setAttendance] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  // FETCH DATA

  useEffect(() => {

    const fetchData =
      async () => {

        try {

          // STUDENT

          const studentRef =
            doc(
              db,
              "classes",
              String(
                params.classId
              ),
              "students",
              String(
                params.studentId
              )
            );

          const studentSnap =
            await getDoc(
              studentRef
            );

          if (
            studentSnap.exists()
          ) {

            setStudent({

              id:
                studentSnap.id,

              ...studentSnap.data(),
            });
          }

          // ATTENDANCE

          const attendanceRef =
            collection(
              db,
              "classes",
              String(
                params.classId
              ),
              "attendance"
            );

          const q = query(

            attendanceRef,

            where(
              "studentId",
              "==",
              String(
                params.studentId
              )
            ),

            orderBy(
              "createdAt",
              "desc"
            )
          );

          const snapshot =
            await getDocs(q);

          const attendanceData:
            any[] = [];

          snapshot.forEach(
            (doc) => {

              attendanceData.push({

                id: doc.id,

                ...doc.data(),
              });
            }
          );

          setAttendance(
            attendanceData
          );

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);
        }
      };

    fetchData();

  }, [
    params.classId,
    params.studentId,
  ]);

  // LOADING

  if (loading) {

    return (

      <div
        className="
          min-h-screen
          flex
          items-center
          justify-center
          bg-[#edf4ff]
          px-4
        "
      >

        <h1
          className="
            text-3xl
            md:text-5xl
            font-black
            text-gray-700
            text-center
          "
        >

          Loading...

        </h1>

      </div>
    );
  }

  // STUDENT NOT FOUND

  if (!student) {

    return (

      <div
        className="
          min-h-screen
          flex
          items-center
          justify-center
          bg-[#edf4ff]
          px-4
        "
      >

        <div className="text-center">

          <h1
            className="
              text-3xl
              md:text-5xl
              font-black
              break-words
            "
          >

            Student Not Found

          </h1>

          <button
            onClick={() =>
              router.back()
            }
            className="
              mt-6
              px-6
              md:px-8
              py-4
              rounded-2xl
              bg-gradient-to-r
              from-indigo-600
              to-cyan-500
              text-white
              font-black
              text-sm
              md:text-base
            "
          >

            Go Back

          </button>

        </div>

      </div>
    );
  }

  // ANALYTICS

  const presentCount =
    attendance.filter(
      (item) =>
        item.status ===
        "Present"
    ).length;

  const absentCount =
    attendance.filter(
      (item) =>
        item.status ===
        "Absent"
    ).length;

  const total =
    attendance.length;

  const percentage =
    total > 0

      ? Math.round(
          (
            presentCount /
            total
          ) * 100
        )

      : 0;

  // CHART DATA

  const chartData =
    attendance
      .slice(0, 10)
      .reverse()
      .map((item) => ({

        date:
          item.date,

        value:
          item.status ===
          "Present"

            ? 100

            : 20,
      }));

  // PERFORMANCE

  const performance =
    percentage >= 90

      ? "Excellent"

      : percentage >= 70

      ? "Good"

      : percentage >= 50

      ? "Average"

      : "Poor";

  return (

    <div
      className="
        min-h-screen
        bg-[#edf4ff]
        pb-20
        overflow-x-hidden
      "
    >

      {/* HEADER */}

      <div
        className="
          relative
          overflow-hidden
          bg-gradient-to-br
          from-[#312e81]
          via-[#2563eb]
          to-[#06b6d4]
          px-4
          md:px-6
          pt-6
          md:pt-8
          pb-24
          md:pb-32
          rounded-b-[35px]
          md:rounded-b-[55px]
          shadow-2xl
        "
      >

        {/* GLOW */}

        <div
          className="
            absolute
            top-0
            right-0
            w-[180px]
            md:w-[350px]
            h-[180px]
            md:h-[350px]
            bg-white/10
            blur-3xl
            rounded-full
          "
        />

        {/* TOP */}

        <div
          className="
            flex
            items-center
            justify-between
            relative
            z-10
            gap-3
          "
        >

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
              md:rounded-3xl
              bg-white/15
              backdrop-blur-xl
              flex
              items-center
              justify-center
              text-white
            "
          >

            <ArrowLeft />

          </button>

          {/* TITLE */}

          <div className="text-center min-w-0">

            <h1
              className="
                text-2xl
                sm:text-3xl
                md:text-5xl
                font-black
                text-white
                break-words
              "
            >

              Analytics

            </h1>

            <p
              className="
                text-white/80
                mt-2
                font-medium
                text-xs
                sm:text-sm
                md:text-base
              "
            >

              Student Attendance Dashboard 🚀

            </p>

          </div>

          <div className="w-12 md:w-14"></div>

        </div>

      </div>

      {/* CONTENT */}

      <div
        className="
          px-4
          md:px-5
          -mt-16
          md:-mt-20
          relative
          z-20
        "
      >

        {/* PROFILE */}

        <motion.div

          initial={{
            opacity: 0,
            y: 40,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          className="
            bg-white
            rounded-[28px]
            md:rounded-[40px]
            p-5
            md:p-8
            shadow-2xl
          "
        >

          <div
            className="
              flex
              flex-col
              xl:flex-row
              items-center
              justify-between
              gap-8
            "
          >

            {/* LEFT */}

            <div
              className="
                flex
                flex-col
                sm:flex-row
                items-center
                gap-5
                md:gap-6
                w-full
              "
            >

              {/* ICON */}

              <div
                className="
                  min-w-[88px]
                  w-24
                  h-24
                  md:w-28
                  md:h-28
                  rounded-[28px]
                  md:rounded-[35px]
                  bg-gradient-to-br
                  from-[#312e81]
                  via-[#2563eb]
                  to-[#06b6d4]
                  flex
                  items-center
                  justify-center
                  text-white
                  shadow-xl
                "
              >

                <GraduationCap
                  size={45}
                  className="md:w-[55px] md:h-[55px]"
                />

              </div>

              {/* INFO */}

              <div
                className="
                  text-center
                  sm:text-left
                  min-w-0
                  flex-1
                "
              >

                <h1
                  className="
                    text-2xl
                    sm:text-3xl
                    md:text-5xl
                    font-black
                    text-gray-800
                    break-words
                  "
                >

                  {student.fullName}

                </h1>

                <div
                  className="
                    flex
                    flex-wrap
                    justify-center
                    sm:justify-start
                    gap-3
                    mt-5
                  "
                >

                  <span
                    className="
                      bg-indigo-100
                      text-indigo-700
                      px-4
                      md:px-5
                      py-2
                      rounded-full
                      font-bold
                      text-xs
                      md:text-sm
                    "
                  >

                    Roll #
                    {" "}
                    {student.rollNumber}

                  </span>

                  <span
                    className="
                      bg-green-100
                      text-green-700
                      px-4
                      md:px-5
                      py-2
                      rounded-full
                      font-bold
                      flex
                      items-center
                      gap-2
                      text-xs
                      md:text-sm
                      break-all
                    "
                  >

                    <Phone size={14} />

                    {student.phone ||
                      "No Phone"}

                  </span>

                </div>

                {/* PERFORMANCE */}

                <div
                  className="
                    mt-5
                    inline-flex
                    items-center
                    gap-2
                    bg-cyan-100
                    text-cyan-700
                    px-4
                    md:px-5
                    py-3
                    rounded-full
                    font-black
                    text-sm
                    md:text-base
                  "
                >

                  <Flame size={18} />

                  {performance}
                  {" "}
                  Performance

                </div>

              </div>

            </div>

            {/* RIGHT CIRCLE */}

            <div
              className="
                relative
                w-36
                h-36
                md:w-44
                md:h-44
                shrink-0
              "
            >

              <svg
                className="
                  w-36
                  h-36
                  md:w-44
                  md:h-44
                  rotate-[-90deg]
                "
              >

                {/* BG */}

                <circle
                  cx="88"
                  cy="88"
                  r="72"
                  stroke="#dbeafe"
                  strokeWidth="14"
                  fill="none"
                />

                {/* PROGRESS */}

                <circle
                  cx="88"
                  cy="88"
                  r="72"
                  stroke="#06b6d4"
                  strokeWidth="14"
                  fill="none"
                  strokeDasharray={452}
                  strokeDashoffset={
                    452 -
                    (
                      452 *
                      percentage
                    ) / 100
                  }
                  strokeLinecap="round"
                />

              </svg>

              {/* TEXT */}

              <div
                className="
                  absolute
                  inset-0
                  flex
                  items-center
                  justify-center
                "
              >

                <div className="text-center">

                  <h1
                    className="
                      text-3xl
                      md:text-5xl
                      font-black
                      text-gray-800
                    "
                  >

                    {percentage}%

                  </h1>

                  <p
                    className="
                      text-gray-500
                      font-semibold
                      text-xs
                      md:text-sm
                    "
                  >

                    Attendance

                  </p>

                </div>

              </div>

            </div>

          </div>

        </motion.div>

        {/* STATS */}

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-3
            gap-5
            md:gap-6
            mt-8
          "
        >

          {/* PRESENT */}

          <motion.div

            initial={{
              opacity: 0,
              y: 30,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            className="
              bg-white
              rounded-[28px]
              md:rounded-[35px]
              p-5
              md:p-7
              shadow-xl
            "
          >

            <div className="flex items-center gap-4 md:gap-5">

              <div
                className="
                  w-14
                  h-14
                  md:w-16
                  md:h-16
                  rounded-3xl
                  bg-green-100
                  flex
                  items-center
                  justify-center
                "
              >

                <CheckCircle2
                  className="text-green-600"
                  size={28}
                />

              </div>

              <div>

                <h1
                  className="
                    text-4xl
                    md:text-5xl
                    font-black
                    text-green-600
                  "
                >

                  {presentCount}

                </h1>

                <p
                  className="
                    text-gray-500
                    text-sm
                    md:text-base
                  "
                >

                  Present Days

                </p>

              </div>

            </div>

          </motion.div>

          {/* ABSENT */}

          <motion.div

            initial={{
              opacity: 0,
              y: 40,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            className="
              bg-white
              rounded-[28px]
              md:rounded-[35px]
              p-5
              md:p-7
              shadow-xl
            "
          >

            <div className="flex items-center gap-4 md:gap-5">

              <div
                className="
                  w-14
                  h-14
                  md:w-16
                  md:h-16
                  rounded-3xl
                  bg-red-100
                  flex
                  items-center
                  justify-center
                "
              >

                <XCircle
                  className="text-red-600"
                  size={28}
                />

              </div>

              <div>

                <h1
                  className="
                    text-4xl
                    md:text-5xl
                    font-black
                    text-red-600
                  "
                >

                  {absentCount}

                </h1>

                <p
                  className="
                    text-gray-500
                    text-sm
                    md:text-base
                  "
                >

                  Absent Days

                </p>

              </div>

            </div>

          </motion.div>

          {/* TOTAL */}

          <motion.div

            initial={{
              opacity: 0,
              y: 50,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            className="
              bg-white
              rounded-[28px]
              md:rounded-[35px]
              p-5
              md:p-7
              shadow-xl
            "
          >

            <div className="flex items-center gap-4 md:gap-5">

              <div
                className="
                  w-14
                  h-14
                  md:w-16
                  md:h-16
                  rounded-3xl
                  bg-cyan-100
                  flex
                  items-center
                  justify-center
                "
              >

                <Trophy
                  className="text-cyan-600"
                  size={28}
                />

              </div>

              <div>

                <h1
                  className="
                    text-4xl
                    md:text-5xl
                    font-black
                    text-cyan-600
                  "
                >

                  {total}

                </h1>

                <p
                  className="
                    text-gray-500
                    text-sm
                    md:text-base
                  "
                >

                  Total Records

                </p>

              </div>

            </div>

          </motion.div>

        </div>

        {/* CHART */}

        <motion.div

          initial={{
            opacity: 0,
            y: 50,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          className="
            mt-8
            bg-white
            rounded-[28px]
            md:rounded-[40px]
            p-5
            md:p-8
            shadow-xl
          "
        >

          <div
            className="
              flex
              flex-col
              sm:flex-row
              sm:items-center
              gap-4
            "
          >

            <div
              className="
                w-14
                h-14
                md:w-16
                md:h-16
                rounded-3xl
                bg-indigo-100
                flex
                items-center
                justify-center
              "
            >

              <CalendarDays
                className="text-indigo-600"
                size={28}
              />

            </div>

            <div>

              <h1
                className="
                  text-2xl
                  sm:text-3xl
                  md:text-4xl
                  font-black
                  text-gray-800
                  break-words
                "
              >

                Attendance Trend

              </h1>

              <p
                className="
                  text-gray-500
                  text-sm
                  md:text-base
                "
              >

                Last 10 Attendance Records

              </p>

            </div>

          </div>

          <div className="mt-10 overflow-x-auto">

            <div className="min-w-[500px]">

              <ResponsiveContainer
                width="100%"
                height={300}
              >

                <AreaChart
                  data={chartData}
                >

                  <XAxis
                    dataKey="date"
                  />

                  <Tooltip />

                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#06b6d4"
                    fill="#67e8f9"
                  />

                </AreaChart>

              </ResponsiveContainer>

            </div>

          </div>

        </motion.div>

        {/* TIMELINE */}

        <motion.div

          initial={{
            opacity: 0,
            y: 60,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          className="
            mt-8
            bg-white
            rounded-[28px]
            md:rounded-[40px]
            p-5
            md:p-8
            shadow-xl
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

            <div>

              <h1
                className="
                  text-2xl
                  sm:text-3xl
                  md:text-4xl
                  font-black
                  text-gray-800
                "
              >

                Attendance Timeline

              </h1>

              <p
                className="
                  text-gray-500
                  mt-2
                  text-sm
                  md:text-base
                "
              >

                Latest Attendance Activity

              </p>

            </div>

            <button
              className="
                bg-gradient-to-r
                from-[#312e81]
                to-[#06b6d4]
                text-white
                px-5
                md:px-6
                py-4
                rounded-2xl
                font-black
                shadow-xl
                flex
                items-center
                justify-center
                gap-3
                text-sm
                md:text-base
                w-full
                xl:w-auto
              "
            >

              <Send size={20} />

              Send Report

            </button>

          </div>

          <div
            className="
              mt-10
              border-l-4
              border-cyan-500
              pl-5
              md:pl-8
              space-y-8
            "
          >

            {attendance.length > 0 ? (

              attendance
                .slice(0, 15)
                .map(
                  (
                    item,
                    index
                  ) => (

                    <div
                      key={index}
                      className="relative"
                    >

                      {/* DOT */}

                      <div
                        className={`
                          absolute
                          -left-[30px]
                          md:-left-[43px]
                          top-3
                          w-4
                          h-4
                          md:w-5
                          md:h-5
                          rounded-full
                          ${
                            item.status ===
                            "Present"

                              ? "bg-green-500"

                              : "bg-red-500"
                          }
                        `}
                      />

                      {/* CARD */}

                      <div
                        className="
                          bg-[#f8fbff]
                          rounded-[24px]
                          md:rounded-3xl
                          p-4
                          md:p-5
                          flex
                          flex-col
                          lg:flex-row
                          lg:items-center
                          lg:justify-between
                          gap-4
                        "
                      >

                        <div>

                          <h1
                            className="
                              text-xl
                              md:text-2xl
                              font-black
                              text-gray-800
                              break-words
                            "
                          >

                            {item.date}

                          </h1>

                          <p
                            className="
                              text-gray-500
                              mt-1
                              text-sm
                              md:text-base
                            "
                          >

                            Student Attendance Record

                          </p>

                        </div>

                        <span
                          className={`
                            px-5
                            md:px-6
                            py-3
                            rounded-full
                            font-black
                            text-sm
                            md:text-lg
                            text-center
                            ${
                              item.status ===
                              "Present"

                                ? `
                                  bg-green-100
                                  text-green-700
                                `

                                : `
                                  bg-red-100
                                  text-red-700
                                `
                            }
                          `}
                        >

                          {item.status}

                        </span>

                      </div>

                    </div>
                  )
                )

            ) : (

              <div className="text-center py-16 md:py-20">

                <h1
                  className="
                    text-2xl
                    md:text-4xl
                    font-black
                    text-gray-800
                  "
                >

                  No Attendance Yet

                </h1>

                <p
                  className="
                    text-gray-500
                    mt-3
                    text-sm
                    md:text-lg
                  "
                >

                  Mark attendance to see analytics 🚀

                </p>

              </div>

            )}

          </div>

        </motion.div>

      </div>

    </div>
  );
}
