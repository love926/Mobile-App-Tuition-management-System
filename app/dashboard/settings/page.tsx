"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  doc,
  getDoc,
  setDoc,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

import {
  Building2,
  Upload,
  Palette,
  FileText,
  Phone,
  MapPin,
  User,
  Save,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export default function SettingsPage() {

  const [loading, setLoading] =
    useState(false);

  const [saved, setSaved] =
    useState(false);

  // FORM STATES
  const [
    schoolName,
    setSchoolName,
  ] = useState("");

  const [
    schoolLogo,
    setSchoolLogo,
  ] = useState("");

  const [
    schoolAddress,
    setSchoolAddress,
  ] = useState("");

  const [
    schoolPhone,
    setSchoolPhone,
  ] = useState("");

  const [
    principalName,
    setPrincipalName,
  ] = useState("");

  const [
    reportFooter,
    setReportFooter,
  ] = useState("");

  const [
    themeColor,
    setThemeColor,
  ] = useState("#4f46e5");

  // REPORT SETTINGS
  const [
    showAttendance,
    setShowAttendance,
  ] = useState(true);

  const [
    showQuizMarks,
    setShowQuizMarks,
  ] = useState(true);

  const [
    showHomework,
    setShowHomework,
  ] = useState(true);

  const [
    showGrade,
    setShowGrade,
  ] = useState(true);

  const [
    showTeacherRemarks,
    setShowTeacherRemarks,
  ] = useState(true);

  // FETCH SETTINGS
  useEffect(() => {

    const fetchSettings =
      async () => {

        try {

          const settingsRef =
            doc(
              db,
              "settings",
              "school"
            );

          const snapshot =
            await getDoc(
              settingsRef
            );

          if (
            snapshot.exists()
          ) {

            const data =
              snapshot.data();

            setSchoolName(
              data.schoolName ||
                ""
            );

            setSchoolLogo(
              data.schoolLogo ||
                ""
            );

            setSchoolAddress(
              data.schoolAddress ||
                ""
            );

            setSchoolPhone(
              data.schoolPhone ||
                ""
            );

            setPrincipalName(
              data.principalName ||
                ""
            );

            setReportFooter(
              data.reportFooter ||
                ""
            );

            setThemeColor(
              data.themeColor ||
                "#4f46e5"
            );

            setShowAttendance(
              data.showAttendance ??
                true
            );

            setShowQuizMarks(
              data.showQuizMarks ??
                true
            );

            setShowHomework(
              data.showHomework ??
                true
            );

            setShowGrade(
              data.showGrade ??
                true
            );

            setShowTeacherRemarks(
              data.showTeacherRemarks ??
                true
            );
          }

        } catch (error) {

          console.log(error);
        }
      };

    fetchSettings();

  }, []);

  // SAVE SETTINGS
  const saveSettings =
    async () => {

      try {

        setLoading(true);

        await setDoc(
          doc(
            db,
            "settings",
            "school"
          ),

          {
            schoolName,
            schoolLogo,
            schoolAddress,
            schoolPhone,
            principalName,
            reportFooter,
            themeColor,

            showAttendance,
            showQuizMarks,
            showHomework,
            showGrade,
            showTeacherRemarks,
          }
        );

        setSaved(true);

        setTimeout(() => {

          setSaved(false);

        }, 3000);

      } catch (error) {

        console.log(error);

        alert(
          "Failed To Save Settings"
        );

      } finally {

        setLoading(false);
      }
    };

  return (

    <div
      className="
        min-h-screen
        bg-[#edf4ff]
        p-4
        md:p-8
        overflow-x-hidden
      "
    >

      {/* HEADER */}

      <div
        className="
          relative
          overflow-hidden
          rounded-[30px]
          md:rounded-[45px]
          bg-gradient-to-br
          from-[#312e81]
          via-[#2563eb]
          to-[#06b6d4]
          p-5
          md:p-8
          shadow-[0_20px_80px_rgba(37,99,235,0.35)]
        "
      >

        {/* GLOW */}

        <div
          className="
            absolute
            top-0
            right-0
            w-[180px]
            md:w-[300px]
            h-[180px]
            md:h-[300px]
            rounded-full
            bg-white/10
            blur-3xl
          "
        />

        <div className="relative z-10">

          <div
            className="
              flex
              flex-col
              sm:flex-row
              sm:items-center
              gap-5
            "
          >

            <div
              className="
                w-16
                h-16
                md:w-20
                md:h-20
                rounded-[24px]
                md:rounded-[30px]
                bg-white/10
                backdrop-blur-xl
                flex
                items-center
                justify-center
                border
                border-white/20
              "
            >

              <Sparkles
                size={32}
                className="text-white"
              />

            </div>

            <div className="min-w-0">

              <h1
                className="
                  text-3xl
                  sm:text-4xl
                  md:text-5xl
                  font-black
                  text-white
                  break-words
                "
              >

                Settings

              </h1>

              <p
                className="
                  text-white/80
                  mt-2
                  text-sm
                  md:text-lg
                "
              >

                Manage School Branding & PDF Reports 🚀

              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT */}

      <div
        className="
          mt-8
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-6
        "
      >

        {/* SCHOOL SETTINGS */}

        <div
          className="
            bg-white/80
            backdrop-blur-2xl
            rounded-[30px]
            md:rounded-[40px]
            p-5
            md:p-8
            shadow-[0_10px_40px_rgba(0,0,0,0.08)]
            border
            border-white/40
          "
        >

          <div
            className="
              flex
              flex-col
              sm:flex-row
              sm:items-center
              gap-4
              mb-8
            "
          >

            <div
              className="
                w-14
                h-14
                md:w-16
                md:h-16
                rounded-3xl
                bg-gradient-to-r
                from-indigo-600
                to-cyan-500
                flex
                items-center
                justify-center
                text-white
              "
            >

              <Building2
                size={28}
              />

            </div>

            <div>

              <h2
                className="
                  text-2xl
                  md:text-3xl
                  font-black
                "
              >

                School Settings

              </h2>

              <p
                className="
                  text-gray-500
                  text-sm
                  md:text-base
                "
              >

                Manage Your School Branding

              </p>
            </div>
          </div>

          {/* SCHOOL NAME */}

          <div className="mb-6">

            <label
              className="
                font-bold
                text-gray-700
                text-sm
                md:text-base
              "
            >

              School Name

            </label>

            <div
              className="
                mt-3
                flex
                items-center
                gap-4
                bg-gray-100
                rounded-2xl
                px-4
                md:px-5
                py-4
              "
            >

              <Building2
                className="
                  text-gray-500
                  shrink-0
                "
              />

              <input
                type="text"
                placeholder="Enter School Name"
                value={schoolName}
                onChange={(e) =>
                  setSchoolName(
                    e.target.value
                  )
                }
                className="
                  bg-transparent
                  outline-none
                  w-full
                  text-sm
                  md:text-lg
                "
              />

            </div>
          </div>

          {/* LOGO */}

          <div className="mb-6">

            <label
              className="
                font-bold
                text-gray-700
                text-sm
                md:text-base
              "
            >

              School Logo URL

            </label>

            <div
              className="
                mt-3
                flex
                items-center
                gap-4
                bg-gray-100
                rounded-2xl
                px-4
                md:px-5
                py-4
              "
            >

              <Upload
                className="
                  text-gray-500
                  shrink-0
                "
              />

              <input
                type="text"
                placeholder="Paste Logo URL"
                value={schoolLogo}
                onChange={(e) =>
                  setSchoolLogo(
                    e.target.value
                  )
                }
                className="
                  bg-transparent
                  outline-none
                  w-full
                  text-sm
                  md:text-lg
                "
              />

            </div>

            {/* LOGO PREVIEW */}

            {schoolLogo && (

              <div className="mt-5">

                <img
                  src={schoolLogo}
                  alt="Logo"
                  className="
                    w-24
                    h-24
                    md:w-28
                    md:h-28
                    rounded-[24px]
                    md:rounded-3xl
                    object-cover
                    border-4
                    border-white
                    shadow-xl
                  "
                />

              </div>
            )}
          </div>

          {/* ADDRESS */}

          <div className="mb-6">

            <label
              className="
                font-bold
                text-gray-700
                text-sm
                md:text-base
              "
            >

              School Address

            </label>

            <div
              className="
                mt-3
                flex
                items-center
                gap-4
                bg-gray-100
                rounded-2xl
                px-4
                md:px-5
                py-4
              "
            >

              <MapPin
                className="
                  text-gray-500
                  shrink-0
                "
              />

              <input
                type="text"
                placeholder="Enter School Address"
                value={schoolAddress}
                onChange={(e) =>
                  setSchoolAddress(
                    e.target.value
                  )
                }
                className="
                  bg-transparent
                  outline-none
                  w-full
                  text-sm
                  md:text-lg
                "
              />

            </div>
          </div>

          {/* PHONE */}

          <div className="mb-6">

            <label
              className="
                font-bold
                text-gray-700
                text-sm
                md:text-base
              "
            >

              School Phone

            </label>

            <div
              className="
                mt-3
                flex
                items-center
                gap-4
                bg-gray-100
                rounded-2xl
                px-4
                md:px-5
                py-4
              "
            >

              <Phone
                className="
                  text-gray-500
                  shrink-0
                "
              />

              <input
                type="text"
                placeholder="Enter School Phone"
                value={schoolPhone}
                onChange={(e) =>
                  setSchoolPhone(
                    e.target.value
                  )
                }
                className="
                  bg-transparent
                  outline-none
                  w-full
                  text-sm
                  md:text-lg
                "
              />

            </div>
          </div>

          {/* PRINCIPAL */}

          <div>

            <label
              className="
                font-bold
                text-gray-700
                text-sm
                md:text-base
              "
            >

              Principal Name

            </label>

            <div
              className="
                mt-3
                flex
                items-center
                gap-4
                bg-gray-100
                rounded-2xl
                px-4
                md:px-5
                py-4
              "
            >

              <User
                className="
                  text-gray-500
                  shrink-0
                "
              />

              <input
                type="text"
                placeholder="Enter Principal Name"
                value={principalName}
                onChange={(e) =>
                  setPrincipalName(
                    e.target.value
                  )
                }
                className="
                  bg-transparent
                  outline-none
                  w-full
                  text-sm
                  md:text-lg
                "
              />

            </div>
          </div>
        </div>

        {/* PDF SETTINGS */}

        <div
          className="
            bg-white/80
            backdrop-blur-2xl
            rounded-[30px]
            md:rounded-[40px]
            p-5
            md:p-8
            shadow-[0_10px_40px_rgba(0,0,0,0.08)]
            border
            border-white/40
          "
        >

          <div
            className="
              flex
              flex-col
              sm:flex-row
              sm:items-center
              gap-4
              mb-8
            "
          >

            <div
              className="
                w-14
                h-14
                md:w-16
                md:h-16
                rounded-3xl
                bg-gradient-to-r
                from-pink-500
                to-purple-500
                flex
                items-center
                justify-center
                text-white
              "
            >

              <FileText
                size={28}
              />

            </div>

            <div>

              <h2
                className="
                  text-2xl
                  md:text-3xl
                  font-black
                "
              >

                PDF Settings

              </h2>

              <p
                className="
                  text-gray-500
                  text-sm
                  md:text-base
                "
              >

                Customize Report Design

              </p>
            </div>
          </div>

          {/* FOOTER */}

          <div className="mb-6">

            <label
              className="
                font-bold
                text-gray-700
                text-sm
                md:text-base
              "
            >

              Report Footer

            </label>

            <textarea
              placeholder="Powered By EduTrack"
              value={reportFooter}
              onChange={(e) =>
                setReportFooter(
                  e.target.value
                )
              }
              className="
                mt-3
                w-full
                bg-gray-100
                rounded-2xl
                p-4
                md:p-5
                outline-none
                text-sm
                md:text-lg
                min-h-[120px]
              "
            />

          </div>

          {/* THEME COLOR */}

          <div className="mb-8">

            <label
              className="
                font-bold
                text-gray-700
                text-sm
                md:text-base
              "
            >

              Theme Color

            </label>

            <div
              className="
                flex
                flex-col
                sm:flex-row
                sm:items-center
                gap-5
                mt-4
              "
            >

              <div
                className="
                  w-20
                  h-20
                  rounded-3xl
                  border-4
                  border-white
                  shadow-xl
                  shrink-0
                "
                style={{
                  background:
                    themeColor,
                }}
              />

              <div
                className="
                  flex
                  items-center
                  gap-4
                  bg-gray-100
                  rounded-2xl
                  px-4
                  md:px-5
                  py-4
                  flex-1
                "
              >

                <Palette
                  className="
                    text-gray-500
                    shrink-0
                  "
                />

                <input
                  type="color"
                  value={themeColor}
                  onChange={(e) =>
                    setThemeColor(
                      e.target.value
                    )
                  }
                  className="
                    w-full
                    h-14
                    border-none
                    bg-transparent
                    cursor-pointer
                  "
                />
              </div>
            </div>
          </div>

          {/* REPORT TOGGLES */}

          <div className="space-y-5">

            <ToggleItem
              title="Show Attendance"
              value={
                showAttendance
              }
              onChange={
                setShowAttendance
              }
            />

            <ToggleItem
              title="Show Quiz Marks"
              value={
                showQuizMarks
              }
              onChange={
                setShowQuizMarks
              }
            />

            <ToggleItem
              title="Show Homework"
              value={
                showHomework
              }
              onChange={
                setShowHomework
              }
            />

            <ToggleItem
              title="Show Grade"
              value={showGrade}
              onChange={
                setShowGrade
              }
            />

            <ToggleItem
              title="Show Teacher Remarks"
              value={
                showTeacherRemarks
              }
              onChange={
                setShowTeacherRemarks
              }
            />

          </div>

          {/* SAVE BUTTON */}

          <button
            onClick={saveSettings}
            disabled={loading}
            className="
              mt-10
              w-full
              bg-gradient-to-r
              from-indigo-600
              via-blue-500
              to-cyan-400
              text-white
              py-4
              md:py-5
              rounded-[22px]
              md:rounded-[25px]
              font-black
              text-lg
              md:text-xl
              shadow-[0_15px_40px_rgba(37,99,235,0.35)]
              hover:scale-[1.02]
              transition-all
              flex
              items-center
              justify-center
              gap-4
            "
          >

            {saved ? (

              <>
                <CheckCircle2 />

                Settings Saved
              </>

            ) : (

              <>
                <Save />

                {loading
                  ? "Saving..."
                  : "Save Settings"}
              </>
            )}

          </button>
        </div>
      </div>
    </div>
  );
}

// TOGGLE COMPONENT

function ToggleItem({
  title,
  value,
  onChange,
}: any) {

  return (

    <div
      className="
        flex
        items-center
        justify-between
        gap-4
        bg-gray-100
        rounded-2xl
        px-4
        md:px-5
        py-5
      "
    >

      <h3
        className="
          font-bold
          text-sm
          md:text-lg
          break-words
        "
      >

        {title}

      </h3>

      <button
        onClick={() =>
          onChange(!value)
        }
        className={`
          relative
          min-w-[64px]
          w-16
          h-9
          rounded-full
          transition-all
          ${
            value
              ? "bg-green-500"
              : "bg-gray-300"
          }
        `}
      >

        <div
          className={`
            absolute
            top-1
            w-7
            h-7
            bg-white
            rounded-full
            transition-all
            ${
              value
                ? "left-8"
                : "left-1"
            }
          `}
        />

      </button>
    </div>
  );
}
