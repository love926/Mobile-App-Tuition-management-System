"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import {
  collection,
  onSnapshot,
  getDocs,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

import {
  Wallet,
  ChevronRight,
  BookOpen,
  Search,
  DollarSign,
  TrendingUp,
  AlertCircle,
  Sparkles,
  Menu,
  Home,
  ClipboardCheck,
  Settings,
  GraduationCap,
  Users,
} from "lucide-react";

import BottomNav from "../../components/BottomNav";

export default function FeesPage() {

  const [classes, setClasses] =
    useState<any[]>([]);

  const [totalStudents, setTotalStudents] =
    useState(0);

  const [paidStudents, setPaidStudents] =
    useState(0);

  const [unpaidStudents, setUnpaidStudents] =
    useState(0);

  const [totalRevenue, setTotalRevenue] =
    useState(0);

  // REALTIME FETCH

  useEffect(() => {

    const unsubscribe = onSnapshot(

      collection(db, "classes"),

      async (snapshot) => {

        const classPromises =
          snapshot.docs.map(

            async (classDoc) => {

              const classData = {

                id: classDoc.id,

                ...classDoc.data(),
              };

              // STUDENTS FETCH

              const studentsSnapshot =
                await getDocs(

                  collection(
                    db,
                    "classes",
                    classDoc.id,
                    "students"
                  )
                );

              const students =
                studentsSnapshot.docs.map(
                  (doc) => ({
                    id: doc.id,
                    ...doc.data(),
                  })
                );

              // TOTAL STUDENTS

              const totalStudents =
                students.length;

              // PAID STUDENTS

              const paidStudents =
                students.filter(
                  (student: any) =>
                    student.feeStatus ===
                    "Paid"
                ).length;

              // PAID AMOUNT

              const paidAmount =
                students.reduce(

                  (
                    acc: number,
                    student: any
                  ) =>

                    acc +
                    Number(
                      student.paidFee || 0
                    ),

                  0
                );

              // PENDING AMOUNT

              const pendingAmount =
                students.reduce(

                  (
                    acc: number,
                    student: any
                  ) =>

                    acc +

                    Number(

                      student.remainingFee ??

                      student.monthlyFee ??

                      1500
                    ),

                  0
                );

              return {

                ...classData,

                students:
                  totalStudents,

                paidStudents,

                paidAmount,

                pendingAmount,
              };
            }
          );

        const updatedClasses =
          await Promise.all(
            classPromises
          );

        setClasses(updatedClasses);

        // GLOBAL STATS

        let total = 0;

        let paid = 0;

        let pending = 0;

        let revenue = 0;

        updatedClasses.forEach(
          (item: any) => {

            total +=
              item.students || 0;

            paid +=
              item.paidAmount || 0;

            pending +=
              item.pendingAmount || 0;

            revenue +=
              item.paidAmount || 0;
          }
        );

        setTotalStudents(total);

        setPaidStudents(paid);

        setUnpaidStudents(pending);

        setTotalRevenue(revenue);
      }
    );

    return () => unsubscribe();

  }, []);

  return (

    <div
      className="
        min-h-screen
        flex
        bg-[#eef4ff]
        overflow-x-hidden
      "
    >

      {/* SIDEBAR */}

      <div
        className="
          hidden
          lg:flex
          w-[300px]
          bg-white/70
          backdrop-blur-3xl
          border-r
          border-white/20
          p-6
          flex-col
          justify-between
          shadow-2xl
        "
      >

        <div>

          {/* LOGO */}

          <div className="flex items-center gap-4 mb-14">

            <div
              className="
                w-20
                h-20
                rounded-[30px]
                bg-gradient-to-br
                from-yellow-500
                via-orange-500
                to-amber-400
                flex
                items-center
                justify-center
                shadow-[0_20px_70px_rgba(251,146,60,0.45)]
              "
            >

              <GraduationCap
                size={38}
                className="text-white"
              />

            </div>

            <div>

              <h1
                className="
                  text-4xl
                  font-black
                  bg-gradient-to-r
                  from-orange-600
                  to-yellow-500
                  bg-clip-text
                  text-transparent
                "
              >

                EduTrack

              </h1>

              <p className="text-gray-500 mt-1">
                Fees Management
              </p>

            </div>
          </div>

          {/* MENU */}

          <div className="space-y-4">

            <Link
              href="/dashboard"
              className="
                flex
                items-center
                gap-4
                px-5
                py-4
                rounded-[24px]
                text-gray-600
                hover:bg-white
                hover:text-orange-600
                hover:shadow-xl
                transition-all
                duration-300
                font-semibold
              "
            >

              <Home size={22} />
              Dashboard

            </Link>

            <Link
              href="/dashboard/class"
              className="
                flex
                items-center
                gap-4
                px-5
                py-4
                rounded-[24px]
                text-gray-600
                hover:bg-white
                hover:text-orange-600
                hover:shadow-xl
                transition-all
                duration-300
                font-semibold
              "
            >

              <BookOpen size={22} />
              Classes

            </Link>

            <Link
              href="/dashboard/attendance"
              className="
                flex
                items-center
                gap-4
                px-5
                py-4
                rounded-[24px]
                text-gray-600
                hover:bg-white
                hover:text-orange-600
                hover:shadow-xl
                transition-all
                duration-300
                font-semibold
              "
            >

              <ClipboardCheck size={22} />
              Attendance

            </Link>

            <Link
              href="/dashboard/fees"
              className="
                flex
                items-center
                justify-between
                px-5
                py-4
                rounded-[24px]
                bg-gradient-to-r
                from-yellow-500
                via-orange-500
                to-amber-500
                text-white
                shadow-[0_20px_60px_rgba(251,146,60,0.35)]
                font-bold
              "
            >

              <div className="flex items-center gap-4">

                <Wallet size={22} />
                Fees

              </div>

              <ChevronRight size={18} />

            </Link>

            <Link
              href="/dashboard/settings"
              className="
                flex
                items-center
                gap-4
                px-5
                py-4
                rounded-[24px]
                text-gray-600
                hover:bg-white
                hover:text-orange-600
                hover:shadow-xl
                transition-all
                duration-300
                font-semibold
              "
            >

              <Settings size={22} />
              Settings

            </Link>
          </div>
        </div>

        {/* PRO CARD */}

        <div
          className="
            relative
            overflow-hidden
            rounded-[35px]
            p-7
            bg-gradient-to-br
            from-yellow-500
            via-orange-500
            to-amber-500
            text-white
            shadow-[0_25px_80px_rgba(251,146,60,0.45)]
          "
        >

          <div
            className="
              absolute
              top-[-40px]
              right-[-40px]
              w-32
              h-32
              rounded-full
              bg-white/10
            "
          />

          <div className="relative z-10">

            <div className="flex items-center gap-3 mb-5">

              <Sparkles />

              <h2 className="text-2xl font-black">
                EduTrack Pro
              </h2>

            </div>

            <p className="text-white/85 leading-7 text-sm">

              Smart fees tracking with
              revenue analytics & reports.

            </p>

            <button
              className="
                mt-6
                w-full
                bg-white
                text-orange-700
                py-4
                rounded-2xl
                font-black
                shadow-xl
              "
            >

              Premium Fees

            </button>
          </div>
        </div>
      </div>

      {/* MAIN */}

      <div className="flex-1 pb-32 w-full">

        {/* HEADER */}

        <div
          className="
            relative
            overflow-hidden
            bg-gradient-to-r
            from-yellow-500
            via-orange-500
            to-amber-500
            px-4
            md:px-8
            pt-6
            pb-16
            md:pb-20
            rounded-b-[40px]
            md:rounded-b-[50px]
            shadow-[0_20px_80px_rgba(251,146,60,0.35)]
          "
        >

          <div
            className="
              flex
              items-center
              justify-between
              gap-4
              relative
              z-10
            "
          >

            <div className="flex items-center gap-3 md:gap-4">

              <button
                className="
                  lg:hidden
                  min-w-[48px]
                  w-12
                  h-12
                  md:w-14
                  md:h-14
                  rounded-2xl
                  bg-white/15
                  backdrop-blur-xl
                  flex
                  items-center
                  justify-center
                  text-white
                "
              >

                <Menu />

              </button>

              <div>

                <h1
                  className="
                    text-3xl
                    md:text-5xl
                    font-black
                    text-white
                    leading-tight
                  "
                >

                  Fees Management

                </h1>

                <p
                  className="
                    text-white/80
                    mt-2
                    text-sm
                    md:text-lg
                  "
                >

                  Track payments & pending fees

                </p>
              </div>
            </div>

            <button
              className="
                min-w-[48px]
                w-12
                h-12
                md:w-14
                md:h-14
                rounded-2xl
                bg-white/15
                backdrop-blur-xl
                flex
                items-center
                justify-center
                text-white
              "
            >

              <Search />

            </button>
          </div>

          {/* STATS */}

          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              xl:grid-cols-4
              gap-5
              mt-10
            "
          >

            <div
              className="
                bg-white/10
                backdrop-blur-xl
                rounded-[30px]
                md:rounded-[35px]
                p-5
                md:p-6
                text-white
              "
            >

              <Users size={28} />

              <p className="mt-5 text-base md:text-lg">
                Students
              </p>

              <h1 className="text-4xl md:text-6xl font-black mt-3 break-words">
                {totalStudents}
              </h1>

            </div>

            <div
              className="
                bg-white/10
                backdrop-blur-xl
                rounded-[30px]
                md:rounded-[35px]
                p-5
                md:p-6
                text-white
              "
            >

              <Wallet size={28} />

              <p className="mt-5 text-base md:text-lg">
                Paid
              </p>

              <h1 className="text-3xl md:text-5xl font-black mt-3 break-words">
                PKR {paidStudents}
              </h1>

            </div>

            <div
              className="
                bg-white/10
                backdrop-blur-xl
                rounded-[30px]
                md:rounded-[35px]
                p-5
                md:p-6
                text-white
              "
            >

              <AlertCircle size={28} />

              <p className="mt-5 text-base md:text-lg">
                Pending
              </p>

              <h1 className="text-3xl md:text-5xl font-black mt-3 break-words">
                PKR {unpaidStudents}
              </h1>

            </div>

            <div
              className="
                bg-white/10
                backdrop-blur-xl
                rounded-[30px]
                md:rounded-[35px]
                p-5
                md:p-6
                text-white
              "
            >

              <TrendingUp size={28} />

              <p className="mt-5 text-base md:text-lg">
                Revenue
              </p>

              <h1 className="text-3xl md:text-5xl font-black mt-3 break-words">
                PKR {totalRevenue}
              </h1>

            </div>
          </div>
        </div>

        {/* BODY */}

        <div className="px-4 md:px-8 -mt-10">

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 md:gap-7">

            {classes.map((item) => (

              <div
                key={item.id}
                className="
                  relative
                  overflow-hidden
                  group
                  bg-white/80
                  backdrop-blur-2xl
                  rounded-[30px]
                  md:rounded-[38px]
                  p-5
                  md:p-7
                  border
                  border-white/30
                  shadow-[0_20px_60px_rgba(15,23,42,0.08)]
                "
              >

                <div className="relative z-10">

                  <div
                    className="
                      flex
                      flex-col
                      xl:flex-row
                      xl:justify-between
                      gap-6
                    "
                  >

                    {/* LEFT */}

                    <div
                      className="
                        flex
                        flex-col
                        sm:flex-row
                        gap-5
                      "
                    >

                      <div
                        className="
                          w-20
                          h-20
                          md:w-24
                          md:h-24
                          rounded-[24px]
                          md:rounded-[30px]
                          bg-gradient-to-br
                          from-yellow-400
                          via-orange-500
                          to-amber-500
                          flex
                          items-center
                          justify-center
                          shrink-0
                        "
                      >

                        <BookOpen
                          size={38}
                          className="text-white"
                        />

                      </div>

                      <div className="min-w-0">

                        <h2
                          className="
                            text-2xl
                            md:text-3xl
                            font-black
                            text-gray-800
                            break-words
                          "
                        >

                          {item.name}

                        </h2>

                        <p className="text-gray-500 mt-2 text-sm md:text-lg">

                          {item.students} Students

                        </p>

                        <div className="flex gap-3 mt-5 flex-wrap">

                          <span
                            className="
                              bg-green-100
                              text-green-700
                              px-4
                              py-2
                              rounded-full
                              font-bold
                              text-xs
                              md:text-sm
                              break-all
                            "
                          >

                            Paid:
                            {" "}
                            PKR {item.paidAmount}

                          </span>

                          <span
                            className="
                              bg-red-100
                              text-red-700
                              px-4
                              py-2
                              rounded-full
                              font-bold
                              text-xs
                              md:text-sm
                              break-all
                            "
                          >

                            Pending:
                            {" "}
                            PKR {item.pendingAmount}

                          </span>

                        </div>

                        <div className="flex gap-3 mt-4 flex-wrap">

                          <span
                            className="
                              bg-blue-100
                              text-blue-700
                              px-4
                              py-2
                              rounded-full
                              font-bold
                              text-xs
                              md:text-sm
                            "
                          >

                            Paid Students:
                            {" "}
                            {item.paidStudents}

                          </span>

                          <span
                            className="
                              bg-orange-100
                              text-orange-700
                              px-4
                              py-2
                              rounded-full
                              font-bold
                              text-xs
                              md:text-sm
                            "
                          >

                            Pending Students:
                            {" "}
                            {item.students - item.paidStudents}

                          </span>

                        </div>
                      </div>
                    </div>

                    {/* RIGHT */}

                    <div
                      className="
                        flex
                        flex-row
                        xl:flex-col
                        items-center
                        xl:items-end
                        justify-between
                        gap-4
                        w-full
                        xl:w-auto
                      "
                    >

                      <div
                        className="
                          bg-yellow-100
                          text-yellow-700
                          px-4
                          md:px-5
                          py-3
                          rounded-2xl
                          font-black
                          flex
                          items-center
                          gap-2
                          text-sm
                          md:text-base
                          break-all
                        "
                      >

                        <DollarSign size={18} />

                        PKR
                        {" "}
                        {(item.students || 0) *
                          (item.fee || 1500)}

                      </div>

                      <Link
                        href={`/dashboard/fees/${item.id}`}
                      >

                        <button
                          className="
                            w-14
                            h-14
                            md:w-16
                            md:h-16
                            rounded-2xl
                            bg-gray-100
                            flex
                            items-center
                            justify-center
                          "
                        >

                          <ChevronRight
                            size={24}
                            className="text-gray-600"
                          />

                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <BottomNav />

      </div>
    </div>
  );
}
