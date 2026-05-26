"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";

import {
  Home,
  BookOpen,
  ClipboardCheck,
  Wallet,
  Settings,
  Plus,
  ChevronRight,
  Bell,
  Menu,
  Search,
  Sparkles,
  TrendingUp,
  GraduationCap,
  Users,
  Pencil,
  Trash2,
} from "lucide-react";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

export default function DashboardPage() {

  const [classes, setClasses] =
    useState<any[]>([]);

  const [className, setClassName] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [
    totalStudents,
    setTotalStudents,
  ] = useState(0);

  const [
    attendancePercentage,
    setAttendancePercentage,
  ] = useState(0);

  const [
    todayPresent,
    setTodayPresent,
  ] = useState(0);

  const [
    todayAbsent,
    setTodayAbsent,
  ] = useState(0);

  // FETCH CLASSES

  const fetchClasses =
    async () => {

      try {

        setLoading(true);

        const querySnapshot =
          await getDocs(
            collection(
              db,
              "classes"
            )
          );

        const data: any[] = [];

        querySnapshot.forEach(
          (docItem) => {

            data.push({

              id:
                docItem.id,

              ...docItem.data(),
            });
          }
        );

        setClasses(data);

        // TOTAL STUDENTS

        let studentsCount = 0;

        data.forEach(
          (item) => {

            studentsCount +=
              item.students || 0;
          }
        );

        setTotalStudents(
          studentsCount
        );

        // ATTENDANCE

        let totalPresent = 0;

        let totalAbsent = 0;

        data.forEach(
          (item) => {

            totalPresent +=
              item.present || 0;

            totalAbsent +=
              item.absent || 0;
          }
        );

        setTodayPresent(
          totalPresent
        );

        setTodayAbsent(
          totalAbsent
        );

        const totalAttendance =
          totalPresent +
          totalAbsent;

        const percentage =
          totalAttendance === 0

            ? 0

            : Math.round(
                (
                  totalPresent /
                  totalAttendance
                ) * 100
              );

        setAttendancePercentage(
          percentage
        );

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);
      }
    };

  // ADD CLASS

  const addClass =
    async () => {

      if (
        !className.trim()
      ) {

        alert(
          "Enter Class Name"
        );

        return;
      }

      try {

        await addDoc(

          collection(
            db,
            "classes"
          ),

          {
            name: className,
            students: 0,
            present: 0,
            absent: 0,
            icon: "📘",
            createdAt:
              new Date(),
          }
        );

        setClassName("");

        fetchClasses();

        alert(
          "Class Added Successfully "
        );

      } catch (error) {

        console.log(error);

        alert(
          "Firebase Error"
        );
      }
    };

  // DELETE CLASS

  const deleteClass =
    async (
      id: string
    ) => {

      try {

        await deleteDoc(
          doc(
            db,
            "classes",
            id
          )
        );

        fetchClasses();

        alert(
          "Class Deleted Successfully"
        );

      } catch (error) {

        console.log(error);
      }
    };

  // EDIT CLASS

  const editClass =
    async (
      id: string,
      oldName: string
    ) => {

      const newName =
        prompt(
          "Enter New Class Name",
          oldName
        );

      if (!newName)
        return;

      try {

        await updateDoc(

          doc(
            db,
            "classes",
            id
          ),

          {
            name: newName,
          }
        );

        fetchClasses();

        alert(
          "Class Updated Successfully"
        );

      } catch (error) {

        console.log(error);
      }
    };

  useEffect(() => {

    fetchClasses();

  }, []);

  return (

    <div
      className="
        min-h-screen
        flex
        bg-[#edf3ff]
        overflow-x-hidden
      "
    >

      {/* SIDEBAR */}

      <div
        className="
          hidden
          lg:flex
          w-[300px]
          bg-white
          border-r
          p-6
          flex-col
          justify-between
          shadow-xl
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
                from-indigo-600
                via-blue-500
                to-cyan-400
                flex
                items-center
                justify-center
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
                  from-indigo-700
                  to-cyan-500
                  bg-clip-text
                  text-transparent
                "
              >

                EduTrack

              </h1>

              <p className="text-gray-500 mt-1">

                Tuition SaaS Dashboard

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
                justify-between
                px-5
                py-4
                rounded-[24px]
                bg-gradient-to-r
                from-indigo-600
                to-cyan-500
                text-white
                font-bold
              "
            >

              <div className="flex items-center gap-4">

                <Home size={22} />

                Dashboard

              </div>

              <ChevronRight size={18} />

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
                hover:bg-gray-100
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
                hover:bg-gray-100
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
                gap-4
                px-5
                py-4
                rounded-[24px]
                text-gray-600
                hover:bg-gray-100
              "
            >

              <Wallet size={22} />

              Fees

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
                hover:bg-gray-100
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
            rounded-[35px]
            p-7
            bg-gradient-to-br
            from-[#4338ca]
            via-[#2563eb]
            to-[#06b6d4]
            text-white
          "
        >

          <div className="flex items-center gap-3 mb-5">

            <Sparkles />

            <h2 className="text-2xl font-black">

              EduTrack Pro

            </h2>

          </div>

          <p
            className="
              text-white/85
              leading-7
              text-sm
            "
          >

            Smart tuition management
            with modern dashboard &
            automation.

          </p>

          <button
            className="
              mt-6
              w-full
              bg-white
              text-indigo-700
              py-4
              rounded-2xl
              font-black
            "
          >

            Premium UI

          </button>

        </div>

      </div>

      {/* MAIN */}

      <div
        className="
          flex-1
          pb-32
          w-full
        "
      >

        {/* HEADER */}

        <div
          className="
            bg-gradient-to-br
            from-[#312e81]
            via-[#2563eb]
            to-[#06b6d4]
            rounded-b-[35px]
            md:rounded-b-[60px]
            px-4
            md:px-10
            pt-6
            md:pt-7
            pb-14
            md:pb-20
          "
        >

          {/* TOP */}

          <div
            className="
              flex
              items-center
              justify-between
              gap-4
            "
          >

            {/* LEFT */}

            <div
              className="
                flex
                items-center
                gap-3
                md:gap-4
                min-w-0
              "
            >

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
                  flex
                  items-center
                  justify-center
                  text-white
                "
              >

                <Menu />

              </button>

              <div className="min-w-0">

                <h1
                  className="
                    text-3xl
                    md:text-5xl
                    font-black
                    text-white
                    break-words
                  "
                >

                  EduTrack

                </h1>

                <p
                  className="
                    text-white/80
                    mt-2
                    text-sm
                    md:text-lg
                  "
                >

                  Modern Tuition Dashboard

                </p>

              </div>

            </div>

            {/* RIGHT */}

            <div className="flex gap-3 md:gap-4">

              <button
                className="
                  min-w-[48px]
                  w-12
                  h-12
                  md:w-14
                  md:h-14
                  rounded-2xl
                  bg-white/15
                  flex
                  items-center
                  justify-center
                  text-white
                "
              >

                <Search />

              </button>

              <button
                className="
                  relative
                  min-w-[48px]
                  w-12
                  h-12
                  md:w-14
                  md:h-14
                  rounded-2xl
                  bg-white/15
                  flex
                  items-center
                  justify-center
                  text-white
                "
              >

                <Bell />

                <span
                  className="
                    absolute
                    top-2
                    right-2
                    w-3
                    h-3
                    rounded-full
                    bg-red-500
                  "
                />

              </button>

            </div>

          </div>

          {/* STATS */}

          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-3
              gap-5
              mt-10
            "
          >

            {/* TOTAL CLASSES */}

            <div
              className="
                bg-white/15
                rounded-[28px]
                md:rounded-[35px]
                p-5
                md:p-7
                text-white
              "
            >

              <BookOpen size={28} />

              <p
                className="
                  mt-5
                  text-base
                  md:text-lg
                "
              >

                Total Classes

              </p>

              <h1
                className="
                  text-4xl
                  md:text-6xl
                  font-black
                  mt-3
                  break-words
                "
              >

                {classes.length}

              </h1>

            </div>

            {/* STUDENTS */}

            <div
              className="
                bg-white/15
                rounded-[28px]
                md:rounded-[35px]
                p-5
                md:p-7
                text-white
              "
            >

              <Users size={28} />

              <p
                className="
                  mt-5
                  text-base
                  md:text-lg
                "
              >

                Students

              </p>

              <h1
                className="
                  text-4xl
                  md:text-6xl
                  font-black
                  mt-3
                  break-words
                "
              >

                {totalStudents}

              </h1>

            </div>

            {/* ATTENDANCE */}

            <div
              className="
                bg-white/15
                rounded-[28px]
                md:rounded-[35px]
                p-5
                md:p-7
                text-white
              "
            >

              <TrendingUp size={28} />

              <p
                className="
                  mt-5
                  text-base
                  md:text-lg
                "
              >

                Overall Attendance

              </p>

              <h1
                className="
                  text-4xl
                  md:text-6xl
                  font-black
                  mt-3
                  break-words
                "
              >

                {attendancePercentage}%

              </h1>

              <p
                className="
                  mt-4
                  text-xs
                  md:text-sm
                  text-white/80
                  break-words
                "
              >

                {new Date().toLocaleDateString(
                  "en-PK",

                  {
                    weekday:
                      "long",

                    day:
                      "numeric",

                    month:
                      "long",

                    year:
                      "numeric",
                  }
                )}

              </p>

            </div>

          </div>

        </div>

        {/* BODY */}

        <div
          className="
            px-4
            md:px-8
            -mt-10
          "
        >

          {/* ADD CLASS */}

          <div
            className="
              bg-white
              rounded-[28px]
              md:rounded-[35px]
              p-5
              md:p-6
              shadow-xl
              mb-8
            "
          >

            <div
              className="
                flex
                flex-col
                md:flex-row
                gap-4
              "
            >

              <input
                type="text"
                placeholder="Enter class name..."
                value={className}
                onChange={(e) =>
                  setClassName(
                    e.target.value
                  )
                }
                className="
                  flex-1
                  bg-[#f4f7ff]
                  rounded-2xl
                  px-5
                  md:px-6
                  py-4
                  md:py-5
                  outline-none
                  text-gray-700
                  text-sm
                  md:text-base
                "
              />

              <button
                onClick={addClass}
                className="
                  bg-gradient-to-r
                  from-indigo-600
                  to-cyan-500
                  px-6
                  md:px-8
                  py-4
                  md:py-5
                  rounded-2xl
                  text-white
                  font-black
                  flex
                  items-center
                  justify-center
                  gap-3
                  w-full
                  md:w-auto
                  text-sm
                  md:text-base
                "
              >

                <Plus size={22} />

                Add Class

              </button>

            </div>

          </div>

          {/* CLASS LIST */}

          {loading ? (

            <div className="text-center py-20">

              <h1
                className="
                  text-2xl
                  md:text-3xl
                  font-black
                  text-gray-700
                "
              >

                Loading...

              </h1>

            </div>

          ) : classes.length === 0 ? (

            <div
              className="
                bg-white
                rounded-[28px]
                md:rounded-[35px]
                p-10
                md:p-16
                text-center
                shadow-xl
              "
            >

              <h1
                className="
                  text-2xl
                  md:text-4xl
                  font-black
                  text-gray-800
                "
              >

                No Classes Found

              </h1>

            </div>

          ) : (

            <div
              className="
                grid
                grid-cols-1
                xl:grid-cols-2
                gap-7
              "
            >

              {classes.map(
                (item) => (

                  <div
                    key={item.id}
                    className="
                      bg-white
                      rounded-[30px]
                      md:rounded-[38px]
                      p-5
                      md:p-7
                      shadow-xl
                    "
                  >

                    <div
                      className="
                        flex
                        flex-col
                        xl:flex-row
                        gap-6
                        justify-between
                      "
                    >

                      {/* LEFT */}

                      <div
                        className="
                          flex
                          flex-col
                          sm:flex-row
                          gap-5
                          min-w-0
                          flex-1
                        "
                      >

                        <div
                          className="
                            min-w-[80px]
                            w-20
                            h-20
                            md:w-24
                            md:h-24
                            rounded-[26px]
                            md:rounded-[30px]
                            bg-gradient-to-br
                            from-indigo-600
                            via-blue-500
                            to-cyan-400
                            flex
                            items-center
                            justify-center
                            text-4xl
                            md:text-5xl
                          "
                        >

                          {item.icon ||
                            "📘"}

                        </div>

                        <div className="flex-1 min-w-0">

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

                          <p
                            className="
                              text-gray-500
                              mt-2
                              text-base
                              md:text-lg
                            "
                          >

                            {item.students}
                            {" "}
                            Students

                          </p>

                          <p
                            className="
                              text-xs
                              md:text-sm
                              text-gray-400
                              mt-2
                              break-words
                            "
                          >

                            {new Date().toLocaleDateString(
                              "en-PK",

                              {
                                weekday:
                                  "long",

                                day:
                                  "numeric",

                                month:
                                  "long",

                                year:
                                  "numeric",
                              }
                            )}

                          </p>

                          <div
                            className="
                              flex
                              gap-3
                              mt-5
                              flex-wrap
                            "
                          >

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
                              "
                            >

                              {item.present || 0}
                              {" "}
                              Present

                            </span>

                            <span
                              className="
                                bg-red-100
                                text-red-600
                                px-4
                                py-2
                                rounded-full
                                font-bold
                                text-xs
                                md:text-sm
                              "
                            >

                              {item.absent || 0}
                              {" "}
                              Absent

                            </span>

                          </div>

                          <div
                            className="
                              flex
                              flex-col
                              sm:flex-row
                              gap-3
                              mt-6
                            "
                          >

                            <button
                              onClick={() =>
                                editClass(
                                  item.id,
                                  item.name
                                )
                              }
                              className="
                                flex
                                items-center
                                justify-center
                                gap-2
                                bg-gradient-to-r
                                from-indigo-600
                                to-blue-500
                                text-white
                                px-5
                                py-3
                                rounded-2xl
                                font-bold
                                text-sm
                                md:text-base
                                w-full
                                sm:w-auto
                              "
                            >

                              <Pencil size={18} />

                              Edit

                            </button>

                            <button
                              onClick={() =>
                                deleteClass(
                                  item.id
                                )
                              }
                              className="
                                flex
                                items-center
                                justify-center
                                gap-2
                                bg-gradient-to-r
                                from-red-500
                                to-pink-500
                                text-white
                                px-5
                                py-3
                                rounded-2xl
                                font-bold
                                text-sm
                                md:text-base
                                w-full
                                sm:w-auto
                              "
                            >

                              <Trash2 size={18} />

                              Delete

                            </button>

                          </div>

                        </div>

                      </div>

                      {/* RIGHT */}

                      <Link
                        href={`/dashboard/class/${item.id}`}
                        className="
                          self-start
                          xl:self-center
                        "
                      >

                        <button
                          className="
                            min-w-[56px]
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

                          <ChevronRight size={24} />

                        </button>

                      </Link>

                    </div>

                  </div>
                )
              )}

            </div>

          )}

        </div>

      </div>

    </div>
  );
}
