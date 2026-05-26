"use client";

import {
  useEffect,
  useState,
} from "react";

import Image from "next/image";

import {
  useParams,
  useRouter,
} from "next/navigation";

import {
  ArrowLeft,
  Camera,
  User,
  Phone,
  Hash,
  UserSquare2,
  ShieldCheck,
  Wallet,
  Sparkles,
  GraduationCap,
  Save,
} from "lucide-react";

import {
  addDoc,
  collection,
  doc,
  updateDoc,
  increment,
  getDocs,
} from "firebase/firestore";

import {
  ref,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";

import {
  db,
  storage,
} from "@/lib/firebase";

export default function AddStudentPage() {

  const router = useRouter();

  const params = useParams();

  const classId = params.id;

  const [loading, setLoading] =
    useState(false);

  const [uploading, setUploading] =
    useState(false);

  const [image, setImage] =
    useState("");

  const [fullName, setFullName] =
    useState("");

  const [fatherName, setFatherName] =
    useState("");

  const [
    fatherWhatsapp,
    setFatherWhatsapp,
  ] = useState("");

  const [
    personalWhatsapp,
    setPersonalWhatsapp,
  ] = useState("");

  // AUTO ROLL NUMBER

  const [rollNumber, setRollNumber] =
    useState("");

  const [monthlyFee, setMonthlyFee] =
    useState("1500");

  // DEFAULT IMAGE

  const defaultImage =
    "https://ui-avatars.com/api/?name=Student&background=4f46e5&color=fff&size=300";

  // AUTO ROLL NUMBER

  useEffect(() => {

    const generateRollNumber =
      async () => {

        try {

          const studentsRef =
            collection(
              db,
              "classes",
              String(classId),
              "students"
            );

          const snapshot =
            await getDocs(
              studentsRef
            );

          // NEXT ROLL NUMBER

          const nextRoll =
            snapshot.size + 1;

          setRollNumber(
            String(nextRoll)
          );

        } catch (error) {

          console.log(error);

        }
      };

    generateRollNumber();

  }, [classId]);

  // IMAGE UPLOAD

  const uploadImage = async (
    e: any
  ) => {

    try {

      const file =
        e.target.files[0];

      if (!file) return;

      setUploading(true);

      const storageRef = ref(
        storage,
        `students/${Date.now()}-${file.name}`
      );

      await uploadBytes(
        storageRef,
        file
      );

      const url =
        await getDownloadURL(
          storageRef
        );

      setImage(url);

    } catch (error) {

      console.log(error);

      alert(
        "Image Upload Failed"
      );

    } finally {

      setUploading(false);

    }
  };

  // ADD STUDENT

  const handleAddStudent =
    async () => {

      if (
        !fullName ||
        !fatherName ||
        !fatherWhatsapp ||
        !personalWhatsapp ||
        !monthlyFee
      ) {

        alert(
          "Please fill all fields"
        );

        return;
      }

      try {

        setLoading(true);

        // ADD STUDENT

        await addDoc(

          collection(
            db,
            "classes",
            String(classId),
            "students"
          ),

          {

            // IMAGE

            image:
              image ||
              defaultImage,

            // BASIC INFO

            fullName,

            fatherName,

            fatherWhatsapp,

            personalWhatsapp,

            // AUTO ROLL NUMBER

            rollNumber,

            // FEES

            monthlyFee:
              Number(monthlyFee),

            paidFee: 0,

            remainingFee:
              Number(monthlyFee),

            feeStatus:
              "Unpaid",

            // ATTENDANCE

            attendance:
              "Present",

            attendancePercentage: 100,

            presentCount: 1,

            absentCount: 0,

            // QUIZ

            quizObtained: 0,

            quizTotal: 0,

            // HOMEWORK

            homeworkStatus:
              "No Homework",

            // REMARKS

            teacherRemarks:
              "No Remarks",

            // GRADE

            grade: "-",

            // STATUS

            status: "active",

            createdAt:
              Date.now(),
          }
        );

        // UPDATE CLASS COUNT

        const classRef = doc(
          db,
          "classes",
          String(classId)
        );

        await updateDoc(
          classRef,
          {
            students:
              increment(1),
          }
        );

        alert(
          "Student Added Successfully "
        );

        router.push(
          `/dashboard/class/${classId}`
        );

      } catch (error) {

        console.log(error);

        alert(
          "Failed to add student"
        );

      } finally {

        setLoading(false);

      }
    };

  return (

    <div
      className="
        min-h-screen
        bg-[#eef4ff]
        overflow-x-hidden
        relative
        pb-40
      "
    >

      {/* BACKGROUND GLOW */}

      <div
        className="
          absolute
          top-[-150px]
          right-[-100px]
          w-[400px]
          h-[400px]
          bg-cyan-400/20
          rounded-full
          blur-3xl
        "
      />

      <div
        className="
          absolute
          bottom-[-150px]
          left-[-100px]
          w-[350px]
          h-[350px]
          bg-indigo-500/20
          rounded-full
          blur-3xl
        "
      />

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
          pt-8
          pb-32
          md:pb-36
          rounded-b-[40px]
          md:rounded-b-[55px]
          shadow-[0_20px_80px_rgba(37,99,235,0.35)]
        "
      >

        {/* TOP */}

        <div className="flex items-center justify-between relative z-10 gap-3">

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
              rounded-3xl
              bg-white/15
              flex
              items-center
              justify-center
              text-white
              backdrop-blur-xl
            "
          >

            <ArrowLeft />

          </button>

          {/* TITLE */}

          <div className="text-center flex-1">

            <div className="flex items-center gap-2 md:gap-3 justify-center">

              <GraduationCap
                size={30}
                className="text-white md:w-[38px] md:h-[38px]"
              />

              <h1
                className="
                  text-2xl
                  md:text-5xl
                  font-black
                  text-white
                "
              >

                Add Student

              </h1>
            </div>

            <p
              className="
                text-white/80
                mt-3
                text-sm
                md:text-lg
              "
            >

              Premium Admission Panel

            </p>
          </div>

          <div className="w-12 md:w-14"></div>
        </div>

        {/* PROFILE */}

        <div className="mt-12 relative z-10">

          <div
            className="
              bg-white/10
              backdrop-blur-2xl
              rounded-[30px]
              md:rounded-[40px]
              p-5
              md:p-8
            "
          >

            <div
              className="
                flex
                flex-col
                items-center
              "
            >

              {/* IMAGE */}

              <div className="relative">

                <div
                  className="
                    absolute
                    inset-0
                    rounded-full
                    bg-gradient-to-r
                    from-cyan-400
                    to-indigo-500
                    blur-xl
                    opacity-60
                  "
                />

                <Image
                  src={
                    image ||
                    defaultImage
                  }
                  alt="student"
                  width={160}
                  height={160}
                  className="
                    relative
                    w-[120px]
                    h-[120px]
                    md:w-[160px]
                    md:h-[160px]
                    rounded-full
                    object-cover
                    border-[6px]
                    border-white
                    shadow-2xl
                  "
                />

                {/* CAMERA */}

                <label
                  className="
                    absolute
                    bottom-1
                    right-1
                    w-12
                    h-12
                    md:w-14
                    md:h-14
                    rounded-full
                    bg-gradient-to-r
                    from-indigo-600
                    to-cyan-500
                    flex
                    items-center
                    justify-center
                    text-white
                    cursor-pointer
                    shadow-2xl
                    border-4
                    border-white
                    hover:scale-110
                    transition-all
                  "
                >

                  <Camera size={22} />

                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={
                      uploadImage
                    }
                  />
                </label>

                {/* UPLOADING */}

                {uploading && (

                  <div
                    className="
                      absolute
                      inset-0
                      rounded-full
                      bg-black/60
                      flex
                      items-center
                      justify-center
                      text-white
                      font-black
                      text-sm
                    "
                  >

                    Uploading...

                  </div>
                )}
              </div>

              {/* NAME */}

              <h1
                className="
                  text-2xl
                  md:text-4xl
                  font-black
                  text-white
                  mt-6
                  text-center
                  break-words
                "
              >

                {
                  fullName ||
                  "Student Name"
                }

              </h1>

              {/* TAGS */}

              <div
                className="
                  flex
                  flex-wrap
                  justify-center
                  gap-3
                  md:gap-4
                  mt-6
                "
              >

                <TagCard
                  icon={
                    <Hash size={18} />
                  }
                  title="Roll"
                  value={rollNumber}
                />

                <TagCard
                  icon={
                    <Wallet size={18} />
                  }
                  title="Monthly Fee"
                  value={`Rs ${monthlyFee}`}
                />

                <TagCard
                  icon={
                    <ShieldCheck size={18} />
                  }
                  title="Status"
                  value="Active"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FORM */}

      <div
        className="
          px-4
          md:px-5
          -mt-20
          relative
          z-20
        "
      >

        <div
          className="
            bg-white
            rounded-[30px]
            md:rounded-[40px]
            p-5
            md:p-6
            shadow-[0_20px_60px_rgba(0,0,0,0.08)]
          "
        >

          {/* BASIC */}

          <SectionTitle
            icon={
              <User className="text-blue-600" />
            }
            title="Basic Information"
          />

          <div className="grid md:grid-cols-2 gap-5 mt-6">

            <InputBox
              label="Full Name"
              icon={
                <User className="text-indigo-500" />
              }
              placeholder="Enter full name"
              value={fullName}
              onChange={setFullName}
            />

            <InputBox
              label="Father Name"
              icon={
                <UserSquare2 className="text-indigo-500" />
              }
              placeholder="Enter father name"
              value={fatherName}
              onChange={setFatherName}
            />

            <InputBox
              label="Father WhatsApp"
              icon={
                <Phone className="text-green-600" />
              }
              placeholder="+92xxxxxxxxxx"
              value={fatherWhatsapp}
              onChange={
                setFatherWhatsapp
              }
            />

            <InputBox
              label="Personal WhatsApp"
              icon={
                <Phone className="text-cyan-600" />
              }
              placeholder="+92xxxxxxxxxx"
              value={
                personalWhatsapp
              }
              onChange={
                setPersonalWhatsapp
              }
            />

            {/* AUTO ROLL NUMBER */}

            <InputBox
              label="Roll Number"
              icon={
                <Hash className="text-indigo-500" />
              }
              placeholder="Auto Generated"
              value={rollNumber}
              disabled
            />

            <InputBox
              label="Monthly Fee"
              icon={
                <Wallet className="text-orange-500" />
              }
              placeholder="1500"
              type="number"
              value={monthlyFee}
              onChange={setMonthlyFee}
            />
          </div>

          {/* INFO CARD */}

          <div
            className="
              mt-10
              bg-gradient-to-r
              from-indigo-50
              via-blue-50
              to-cyan-50
              rounded-[30px]
              md:rounded-[35px]
              p-5
              md:p-6
              border
              border-blue-100
            "
          >

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">

              <div
                className="
                  min-w-[64px]
                  w-16
                  h-16
                  md:w-20
                  md:h-20
                  rounded-3xl
                  bg-gradient-to-r
                  from-indigo-600
                  to-cyan-500
                  flex
                  items-center
                  justify-center
                  text-white
                  shadow-xl
                "
              >

                <Sparkles size={32} />

              </div>

              <div>

                <h2
                  className="
                    text-2xl
                    md:text-3xl
                    font-black
                    text-gray-800
                  "
                >

                  Smart Student System

                </h2>

                <p
                  className="
                    text-gray-600
                    mt-2
                    leading-relaxed
                    text-sm
                    md:text-base
                  "
                >

                  Roll numbers auto generate,
                  attendance initializes,
                  reports activate &
                  analytics start automatically

                </p>
              </div>
            </div>
          </div>

          {/* BUTTON */}

          <button
            onClick={handleAddStudent}
            disabled={
              loading || uploading
            }
            className="
              mt-10
              w-full
              bg-gradient-to-r
              from-indigo-600
              via-blue-500
              to-cyan-500
              py-4
              md:py-5
              rounded-[24px]
              md:rounded-[28px]
              text-white
              font-black
              text-lg
              md:text-xl
              shadow-[0_20px_50px_rgba(37,99,235,0.35)]
              hover:scale-[1.02]
              transition-all
              flex
              items-center
              justify-center
              gap-4
            "
          >

            <Save size={24} />

            {
              loading

                ? "Saving Student..."

                : uploading

                ? "Uploading Image..."

                : "Create Student "
            }

          </button>
        </div>
      </div>
    </div>
  );
}

// TAG CARD

function TagCard({
  icon,
  title,
  value,
}: any) {

  return (

    <div
      className="
        px-4
        md:px-6
        py-3
        md:py-4
        rounded-3xl
        bg-white/15
        backdrop-blur-xl
        text-white
        border
        border-white/10
        flex
        items-center
        gap-3
      "
    >

      {icon}

      <div>

        <p className="text-xs text-white/70">

          {title}

        </p>

        <h2 className="font-black text-sm md:text-lg">

          {value}

        </h2>
      </div>
    </div>
  );
}

// SECTION TITLE

function SectionTitle({
  icon,
  title,
}: any) {

  return (

    <div className="flex items-center gap-4">

      <div
        className="
          w-12
          h-12
          md:w-14
          md:h-14
          rounded-3xl
          bg-[#f3f7ff]
          flex
          items-center
          justify-center
        "
      >

        {icon}

      </div>

      <h2
        className="
          text-2xl
          md:text-3xl
          font-black
        "
      >

        {title}

      </h2>
    </div>
  );
}

// INPUT BOX

function InputBox({
  label,
  icon,
  placeholder,
  value,
  onChange,
  type = "text",
  disabled = false,
}: any) {

  return (

    <div>

      <label
        className="
          text-sm
          font-bold
          text-gray-700
        "
      >

        {label}

      </label>

      <div
        className="
          mt-3
          flex
          items-center
          gap-4
          bg-[#f3f7ff]
          px-4
          md:px-5
          py-4
          md:py-5
          rounded-3xl
          border-2
          border-transparent
          focus-within:border-blue-500
          transition-all
        "
      >

        {icon}

        <input
          type={type}
          placeholder={placeholder}
          value={value}
          disabled={disabled}
          onChange={(e) =>
            onChange?.(
              e.target.value
            )
          }
          className="
            bg-transparent
            outline-none
            w-full
            text-base
            md:text-lg
            font-semibold
            disabled:text-gray-500
          "
        />
      </div>
    </div>
  );
}
