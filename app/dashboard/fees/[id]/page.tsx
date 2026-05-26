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
  onSnapshot,
  doc,
  updateDoc,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

import {
  MoreVertical,
  ArrowLeft,
  Search,
  Wallet,
  CheckCircle2,
  TrendingUp,
  AlertCircle,
} from "lucide-react";

import BottomNav from "../../../components/BottomNav";

export default function SingleFeesPage() {

  const router = useRouter();

  const params = useParams();

  const classId = params.id;

  const [students, setStudents] =
    useState<any[]>([]);

  const [search, setSearch] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // REAL TIME FETCH 🔥

  useEffect(() => {

    const unsubscribe = onSnapshot(

      collection(
        db,
        "classes",
        String(classId),
        "students"
      ),

      (snapshot) => {

        const data =
          snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));

        setStudents(data);
      }
    );

    return () => unsubscribe();

  }, [classId]);

  // PAYMENT SYSTEM

  const handleFeePayment = async (
    student: any
  ) => {

    try {

      setLoading(true);

      const defaultFee =
        Number(
          student.monthlyFee
        ) || 1500;

      const enteredFee = prompt(
        `Monthly Fee = ${defaultFee}\n\nEnter Paid Amount`,
        String(defaultFee)
      );

      if (
        enteredFee === null ||
        enteredFee === ""
      ) {

        setLoading(false);

        return;
      }

      const paidAmount =
        Number(enteredFee);

      const remaining =
        defaultFee - paidAmount;

      let feeStatus = "Unpaid";

      if (remaining <= 0) {

        feeStatus = "Paid";

      } else if (
        paidAmount > 0
      ) {

        feeStatus = "Partial";
      }

      // UPDATE FIREBASE

      await updateDoc(

        doc(
          db,
          "classes",
          String(classId),
          "students",
          student.id
        ),

        {
          paidFee: paidAmount,

          remainingFee:
            remaining,

          feeStatus,
        }
      );

      alert("Fee Updated Successfully");

    } catch (error) {

      console.log(error);

      alert("Payment Failed");

    } finally {

      setLoading(false);
    }
  };

  // FILTER

  const filteredStudents =
    students.filter((student) =>
      student.fullName
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  // STATS

  const paidStudents =
    students.filter(
      (student) =>
        student.feeStatus ===
        "Paid"
    ).length;

  const unpaidStudents =
    students.filter(
      (student) =>
        student.feeStatus !==
        "Paid"
    ).length;

  // TOTAL COLLECTION

  const totalCollection =
    students.reduce(

      (acc, student) =>

        acc +
        Number(
          student.paidFee || 0
        ),

      0
    );

  // TOTAL PENDING

  const pendingCollection =
    students.reduce(

      (acc, student) =>

        acc +

        Number(

          student.remainingFee ??

          student.monthlyFee ??

          1500
        ),

      0
    );

  return (

    <div className="min-h-screen bg-[#f4f7fb] pb-32 overflow-x-hidden">

      {/* HEADER */}

      <div
        className="
          bg-gradient-to-r
          from-yellow-500
          via-orange-500
          to-amber-500
          rounded-b-[35px]
          md:rounded-b-[45px]
          p-4
          md:p-6
          text-white
          shadow-2xl
          relative
          overflow-hidden
        "
      >

        {/* BLUR */}

        <div
          className="
            absolute
            -top-10
            -right-10
            w-40
            h-40
            bg-white/10
            rounded-full
            blur-3xl
          "
        />

        {/* TOP */}

        <div
          className="
            flex
            items-center
            justify-between
            gap-3
            relative
            z-10
          "
        >

          {/* LEFT */}

          <div className="flex items-center gap-3 md:gap-4 min-w-0">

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
                flex
                items-center
                justify-center
                backdrop-blur-xl
              "
            >

              <ArrowLeft />

            </button>

            {/* TITLE */}

            <div className="min-w-0">

              <h1
                className="
                  text-2xl
                  md:text-4xl
                  font-black
                  break-words
                "
              >

                Fees Management

              </h1>

              <p
                className="
                  text-white/80
                  mt-1
                  text-sm
                  md:text-base
                "
              >

                Manage class fees

              </p>
            </div>
          </div>

          {/* SEARCH */}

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
              backdrop-blur-xl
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
            sm:grid-cols-3
            gap-4
            mt-8
            relative
            z-10
          "
        >

          {/* STUDENTS */}

          <div
            className="
              bg-white/10
              rounded-[24px]
              md:rounded-3xl
              p-4
              text-center
              backdrop-blur-xl
            "
          >

            <h2
              className="
                text-3xl
                md:text-4xl
                font-black
              "
            >

              {students.length}

            </h2>

            <p
              className="
                text-white/70
                text-sm
                md:text-base
                mt-1
              "
            >

              Students

            </p>
          </div>

          {/* PAID */}

          <div
            className="
              bg-white/10
              rounded-[24px]
              md:rounded-3xl
              p-4
              text-center
              backdrop-blur-xl
            "
          >

            <h2
              className="
                text-3xl
                md:text-4xl
                font-black
              "
            >

              {paidStudents}

            </h2>

            <p
              className="
                text-white/70
                text-sm
                md:text-base
                mt-1
              "
            >

              Paid

            </p>
          </div>

          {/* PENDING */}

          <div
            className="
              bg-white/10
              rounded-[24px]
              md:rounded-3xl
              p-4
              text-center
              backdrop-blur-xl
            "
          >

            <h2
              className="
                text-3xl
                md:text-4xl
                font-black
              "
            >

              {unpaidStudents}

            </h2>

            <p
              className="
                text-white/70
                text-sm
                md:text-base
                mt-1
              "
            >

              Pending

            </p>
          </div>
        </div>
      </div>

      {/* CONTENT */}

      <div className="p-4 md:p-5">

        {/* SEARCH */}

        <div
          className="
            bg-white
            rounded-[24px]
            md:rounded-[30px]
            p-4
            shadow-sm
            flex
            items-center
            gap-3
            mb-6
          "
        >

          <Search className="text-gray-400 shrink-0" />

          <input
            type="text"
            placeholder="Search student..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="
              w-full
              outline-none
              bg-transparent
              text-sm
              md:text-base
            "
          />
        </div>

        {/* SUMMARY */}

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            gap-4
            mb-6
          "
        >

          {/* COLLECTION */}

          <div
            className="
              bg-white
              rounded-[24px]
              md:rounded-[30px]
              p-5
              shadow-sm
            "
          >

            <div className="flex items-center gap-3">

              <div
                className="
                  min-w-[56px]
                  w-14
                  h-14
                  rounded-2xl
                  bg-green-100
                  flex
                  items-center
                  justify-center
                "
              >

                <TrendingUp className="text-green-600" />

              </div>

              <div className="min-w-0">

                <h2
                  className="
                    text-xl
                    md:text-2xl
                    font-black
                    text-gray-800
                    break-words
                  "
                >

                  PKR {totalCollection}

                </h2>

                <p
                  className="
                    text-gray-500
                    text-sm
                    md:text-base
                    mt-1
                  "
                >

                  Total Collection

                </p>
              </div>
            </div>
          </div>

          {/* PENDING */}

          <div
            className="
              bg-white
              rounded-[24px]
              md:rounded-[30px]
              p-5
              shadow-sm
            "
          >

            <div className="flex items-center gap-3">

              <div
                className="
                  min-w-[56px]
                  w-14
                  h-14
                  rounded-2xl
                  bg-red-100
                  flex
                  items-center
                  justify-center
                "
              >

                <Wallet className="text-red-600" />

              </div>

              <div className="min-w-0">

                <h2
                  className="
                    text-xl
                    md:text-2xl
                    font-black
                    text-gray-800
                    break-words
                  "
                >

                  PKR {pendingCollection}

                </h2>

                <p
                  className="
                    text-gray-500
                    text-sm
                    md:text-base
                    mt-1
                  "
                >

                  Pending Fees

                </p>
              </div>
            </div>
          </div>
        </div>

        {/* STUDENTS */}

        <div
          className="
            bg-white
            rounded-[28px]
            md:rounded-[35px]
            p-4
            md:p-5
            shadow-sm
          "
        >

          <div className="space-y-5">

            {filteredStudents.map(
              (student, index) => (

                <div
                  key={student.id}
                  className="
                    flex
                    flex-col
                    xl:flex-row
                    xl:items-center
                    xl:justify-between
                    gap-5
                    bg-gray-50
                    rounded-[24px]
                    md:rounded-[25px]
                    p-4
                  "
                >

                  {/* LEFT */}

                  <div
                    className="
                      flex
                      items-start
                      sm:items-center
                      gap-4
                      min-w-0
                    "
                  >

                    <div
                      className="
                        min-w-[32px]
                        text-center
                        font-bold
                        text-gray-500
                      "
                    >

                      {index + 1}

                    </div>

                    <img
                      src="https://i.pravatar.cc/150"
                      className="
                        w-14
                        h-14
                        md:w-16
                        md:h-16
                        rounded-2xl
                        object-cover
                        shrink-0
                      "
                    />

                    <div className="min-w-0">

                      <h2
                        className="
                          text-base
                          md:text-lg
                          font-bold
                          text-gray-800
                          break-words
                        "
                      >

                        {student.fullName}

                      </h2>

                      <p
                        className="
                          text-sm
                          text-gray-500
                          mt-1
                        "
                      >

                        Roll #
                        {student.rollNumber}

                      </p>

                      <p
                        className="
                          text-xs
                          md:text-sm
                          text-gray-400
                          mt-1
                          break-words
                        "
                      >

                        Fee:
                        {" "}
                        PKR
                        {" "}
                        {student.monthlyFee || 1500}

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
                      w-full
                      xl:w-auto
                    "
                  >

                    {/* STATUS */}

                    <button
                      disabled={loading}

                      onClick={() =>
                        handleFeePayment(
                          student
                        )
                      }

                      className={`
                        px-5
                        py-3
                        rounded-full
                        font-bold
                        text-sm
                        transition-all
                        flex
                        items-center
                        justify-center
                        gap-2
                        w-full
                        sm:w-auto

                        ${
                          student.feeStatus ===
                          "Paid"

                            ? `
                              bg-green-100
                              text-green-700
                            `

                            : student.feeStatus ===
                              "Partial"

                            ? `
                              bg-yellow-100
                              text-yellow-700
                            `

                            : `
                              bg-red-100
                              text-red-600
                            `
                        }
                      `}
                    >

                      {
                        student.feeStatus ===
                        "Paid"

                          ? (
                            <CheckCircle2
                              size={16}
                            />
                          )

                          : (
                            <AlertCircle
                              size={16}
                            />
                          )
                      }

                      {
                        student.feeStatus ||
                        "Unpaid"
                      }

                    </button>

                    {/* MENU */}

                    <button
                      className="
                        min-w-[44px]
                        w-full
                        sm:w-11
                        h-11
                        rounded-2xl
                        bg-gray-100
                        flex
                        items-center
                        justify-center
                      "
                    >

                      <MoreVertical
                        className="text-gray-500"
                      />

                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* MOBILE NAV */}

      <BottomNav />

    </div>
  );
}
