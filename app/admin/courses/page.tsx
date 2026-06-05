"use client";

import React, { useState, useEffect } from "react";
import { getCourses, addCourse, deleteCourse, resetCoursesToDefault, Course } from "@/lib/coursesService";

export default function AdminCourseManagement() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Form states
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("AI & Data");
  const [level, setLevel] = useState("Beginner");
  const [instructor, setInstructor] = useState("");
  const [duration, setDuration] = useState("Custom Pace");
  const [lessons, setLessons] = useState("1:1 Live Session");
  const [badgeIcon, setBadgeIcon] = useState("verified");
  const [description, setDescription] = useState("");

  // Syllabus & Overview details form states
  const [showSyllabusDetails, setShowSyllabusDetails] = useState(false);
  const [overviewText, setOverviewText] = useState("");
  
  // Module 1
  const [mod1Title, setMod1Title] = useState("");
  const [mod1Duration, setMod1Duration] = useState("Week 1");
  const [mod1Topics, setMod1Topics] = useState("");
  const [mod1Project, setMod1Project] = useState("");
  
  // Module 2
  const [mod2Title, setMod2Title] = useState("");
  const [mod2Duration, setMod2Duration] = useState("Week 2");
  const [mod2Topics, setMod2Topics] = useState("");
  const [mod2Project, setMod2Project] = useState("");
  
  // Image handling: either upload file or enter URL
  const [imageType, setImageType] = useState<"url" | "upload">("url");
  const [imageUrl, setImageUrl] = useState("");
  const [imageFileBase64, setImageFileBase64] = useState("");
  const [imageFileName, setImageFileName] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const badgeIcons = [
    { value: "verified", label: "Verified Star" },
    { value: "local_fire_department", label: "Hot Trend (Fire)" },
    { value: "trending_up", label: "Trending Up (Graph)" },
    { value: "bolt", label: "Advanced (Bolt)" },
    { value: "shield", label: "Shield (Security)" },
    { value: "new_releases", label: "New Release (Exclamation)" },
    { value: "terminal", label: "Developer Terminal" },
    { value: "admin_panel_settings", label: "Admin Panel" },
    { value: "menu_book", label: "Book Open" }
  ];

  const loadCoursesData = async () => {
    setLoading(true);
    try {
      const data = await getCourses();
      setCourses(data);
    } catch (err) {
      console.error("Failed to load courses", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCoursesData();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Please choose a valid image file.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) { // 2MB limit
      setError("Image size exceeds 2MB limit.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImageFileBase64(reader.result as string);
      setImageFileName(file.name);
      setError("");
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleResetDefaults = () => {
    if (confirm("Are you sure you want to reset courses back to the 8 default courses? All custom changes will be overwritten in local view.")) {
      resetCoursesToDefault();
      setSuccess("Reset courses to defaults successfully!");
      loadCoursesData();
      setTimeout(() => setSuccess(""), 4000);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    const finalImage = imageType === "url" ? imageUrl : imageFileBase64;

    if (!title.trim()) {
      setError("Course Title is required.");
      setSubmitting(false);
      return;
    }
    if (!instructor.trim()) {
      setError("Instructor Name is required.");
      setSubmitting(false);
      return;
    }
    if (!finalImage) {
      setError("Please provide a course cover image (either a valid URL or upload a file).");
      setSubmitting(false);
      return;
    }
    if (!description.trim()) {
      setError("Course Description is required.");
      setSubmitting(false);
      return;
    }

    const parseTopics = (text: string): string[] => {
      if (!text.trim()) return [];
      return text
        .split(/[\n,]/)
        .map(t => t.trim())
        .filter(t => t.length > 0);
    };

    const mod1TopicsArr = parseTopics(mod1Topics);
    const mod2TopicsArr = parseTopics(mod2Topics);

    const syllabusModules: any[] = [];
    if (mod1Title.trim() || mod1TopicsArr.length > 0) {
      syllabusModules.push({
        title: mod1Title.trim() || "Module 1",
        duration: mod1Duration.trim() || "Week 1",
        topics: mod1TopicsArr.length > 0 ? mod1TopicsArr : ["Introduction to Course Concepts"],
        project: mod1Project.trim() || undefined
      });
    }
    if (mod2Title.trim() || mod2TopicsArr.length > 0) {
      syllabusModules.push({
        title: mod2Title.trim() || "Module 2",
        duration: mod2Duration.trim() || "Week 2",
        topics: mod2TopicsArr.length > 0 ? mod2TopicsArr : ["Advanced Course Applications"],
        project: mod2Project.trim() || undefined
      });
    }

    try {
      const added = await addCourse({
        title,
        category,
        level,
        instructor,
        image: finalImage,
        duration,
        lessons,
        badgeIcon,
        description,
        type: "enroll",
        rating: "4.9 (10+)",
        overviewText: overviewText.trim() || undefined,
        syllabusModules: syllabusModules.length > 0 ? syllabusModules : undefined
      });

      setSuccess(`"${added.title}" has been successfully added to Vedaleo catalog!`);
      
      // Reset form states
      setTitle("");
      setInstructor("");
      setImageUrl("");
      setImageFileBase64("");
      setImageFileName("");
      setDescription("");
      setDuration("Custom Pace");
      setLessons("1:1 Live Session");
      setOverviewText("");
      setMod1Title("");
      setMod1Duration("Week 1");
      setMod1Topics("");
      setMod1Project("");
      setMod2Title("");
      setMod2Duration("Week 2");
      setMod2Topics("");
      setMod2Project("");
      setShowSyllabusDetails(false);

      // Reload list
      loadCoursesData();
      
      // Auto-hide success
      setTimeout(() => setSuccess(""), 5000);
    } catch (err: any) {
      setError(err?.message || "Failed to add the course. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete the course "${name}"?`)) {
      try {
        await deleteCourse(id);
        setSuccess(`"${name}" deleted successfully.`);
        loadCoursesData();
        setTimeout(() => setSuccess(""), 4000);
      } catch (err: any) {
        setError("Failed to delete the course.");
      }
    }
  };

  return (
    <div className="space-y-12 animate-fade-in">
      {/* Header */}
      <section className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Course Management Console
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Add new courses with beautiful visuals or audit current listings instantly.
            </p>
          </div>
          <button 
            onClick={handleResetDefaults}
            className="px-6 py-2.5 bg-white border border-outline-variant/20 rounded-xl text-primary hover:bg-primary/5 font-bold text-xs flex items-center gap-2 hover:shadow-md transition-all self-start sm:self-auto"
          >
            <span className="material-symbols-outlined text-[16px]">restart_alt</span>
            <span>Reset Default 8 Courses</span>
          </button>
        </div>
      </section>

      {/* Main Splits */}
      <div className="grid grid-cols-12 gap-8">
        
        {/* Left Column: Form to Add Course */}
        <div className="col-span-12 xl:col-span-6">
          <div className="glass-card rounded-[2.5rem] p-8 sm:p-10 space-y-6 bg-white border border-slate-100 shadow-xl">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[24px]">library_add</span>
              </div>
              <div>
                <h3 className="font-headline text-lg font-extrabold text-on-surface">Publish New Course</h3>
                <p className="text-[11px] text-on-surface-variant/80 font-bold mt-0.5">Specify curriculum metadata & rich visualization</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Course Title</label>
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Prompt Engineering"
                    className="w-full border border-slate-200 hover:border-slate-350 focus:border-primary focus:ring-1 focus:ring-primary/20 rounded-2xl p-4 text-xs font-semibold bg-white outline-none transition-all"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Lead Instructor</label>
                  <input
                    value={instructor}
                    onChange={(e) => setInstructor(e.target.value)}
                    placeholder="e.g. Dr. Aris Thorne"
                    className="w-full border border-slate-200 hover:border-slate-350 focus:border-primary focus:ring-1 focus:ring-primary/20 rounded-2xl p-4 text-xs font-semibold bg-white outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Category Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-slate-200 rounded-2xl p-4 text-xs font-semibold bg-white outline-none focus:border-primary transition-all"
                  >
                    <option value="AI & Data">AI & Data</option>
                    <option value="Development">Development</option>
                    <option value="Design">Design</option>
                    <option value="Business">Business</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Difficulty Level</label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="w-full border border-slate-200 rounded-2xl p-4 text-xs font-semibold bg-white outline-none focus:border-primary transition-all"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Pace & Duration</label>
                  <input
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="e.g. Custom Pace or 12h 45m"
                    className="w-full border border-slate-200 hover:border-slate-350 focus:border-primary focus:ring-1 focus:ring-primary/20 rounded-2xl p-4 text-xs font-semibold bg-white outline-none transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Lessons / Delivery</label>
                  <input
                    value={lessons}
                    onChange={(e) => setLessons(e.target.value)}
                    placeholder="e.g. 1:1 Live Session or 42 Lessons"
                    className="w-full border border-slate-200 hover:border-slate-350 focus:border-primary focus:ring-1 focus:ring-primary/20 rounded-2xl p-4 text-xs font-semibold bg-white outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Visual Badge Icon</label>
                  <select
                    value={badgeIcon}
                    onChange={(e) => setBadgeIcon(e.target.value)}
                    className="w-full border border-slate-200 rounded-2xl p-4 text-xs font-semibold bg-white outline-none focus:border-primary transition-all"
                  >
                    {badgeIcons.map((ic) => (
                      <option key={ic.value} value={ic.value}>{ic.label}</option>
                    ))}
                  </select>
                </div>
                
                <div className="space-y-1 flex flex-col justify-end">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider mb-2">Image Source Mode</label>
                  <div className="flex bg-slate-100 rounded-xl p-1 gap-1">
                    <button
                      type="button"
                      onClick={() => setImageType("url")}
                      className={`flex-1 py-2 text-[10px] font-bold rounded-lg transition-all ${
                        imageType === "url"
                          ? "bg-white text-primary shadow-sm"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      Remote URL
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageType("upload")}
                      className={`flex-1 py-2 text-[10px] font-bold rounded-lg transition-all ${
                        imageType === "upload"
                          ? "bg-white text-primary shadow-sm"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      File Upload
                    </button>
                  </div>
                </div>
              </div>

              {/* Image Input Container */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Course Visual Banner</label>
                {imageType === "url" ? (
                  <input
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    className="w-full border border-slate-200 hover:border-slate-350 focus:border-primary focus:ring-1 focus:ring-primary/20 rounded-2xl p-4 text-xs font-semibold bg-white outline-none transition-all"
                  />
                ) : (
                  <div
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-6 text-center flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
                      dragActive
                        ? "border-primary bg-primary/5"
                        : imageFileBase64
                        ? "border-emerald-400 bg-emerald-50/20"
                        : "border-slate-200 hover:border-slate-350 hover:bg-slate-50/30"
                    }`}
                  >
                    <input
                      type="file"
                      id="course-image-upload"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <label htmlFor="course-image-upload" className="w-full cursor-pointer space-y-2">
                      <span className="material-symbols-outlined text-[32px] text-slate-400">
                        {imageFileBase64 ? "check_circle" : "cloud_upload"}
                      </span>
                      <p className="text-xs font-bold text-slate-700">
                        {imageFileBase64 ? "Image Ready" : "Drag and drop or click to upload"}
                      </p>
                      <p className="text-[10px] text-slate-400 font-semibold">
                        {imageFileName ? `Selected: ${imageFileName}` : "PNG, JPG or WEBP (Max 2MB)"}
                      </p>
                    </label>
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Course Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Summarize course content and highlight skills student will master..."
                  rows={4}
                  className="w-full border border-slate-200 hover:border-slate-350 focus:border-primary focus:ring-1 focus:ring-primary/20 rounded-2xl p-4 text-xs font-semibold bg-white outline-none transition-all resize-none"
                  required
                />
              </div>

              {/* Expandable Syllabus Section */}
              <div className="border border-slate-100 rounded-2xl overflow-hidden bg-slate-50/50">
                <button
                  type="button"
                  onClick={() => setShowSyllabusDetails(!showSyllabusDetails)}
                  className="w-full flex justify-between items-center p-4 text-xs font-bold text-slate-700 bg-slate-100/50 hover:bg-slate-100 transition-all cursor-pointer border-none outline-none"
                >
                  <span className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">format_list_bulleted</span>
                    <span>Course Syllabus Details (Optional)</span>
                  </span>
                  <span className="material-symbols-outlined text-[18px] transition-transform duration-300" style={{ transform: showSyllabusDetails ? "rotate(180deg)" : "rotate(0deg)" }}>
                    keyboard_arrow_down
                  </span>
                </button>

                {showSyllabusDetails && (
                  <div className="p-5 space-y-4 border-t border-slate-150/50 bg-white animate-fade-in">
                    {/* Syllabus Overview */}
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Detailed Subject Overview</label>
                      <textarea
                        value={overviewText}
                        onChange={(e) => setOverviewText(e.target.value)}
                        placeholder="Detailed overview for the course details modal... (Falls back to Course Description if empty)"
                        rows={3}
                        className="w-full border border-slate-200 hover:border-slate-350 focus:border-primary focus:ring-1 focus:ring-primary/20 rounded-2xl p-4 text-xs font-semibold bg-white outline-none transition-all resize-none"
                      />
                    </div>

                    {/* Module 1 */}
                    <div className="border-t border-slate-100 pt-4 space-y-3">
                      <h4 className="text-xs font-extrabold text-primary uppercase tracking-wide">Module 1 Specifications</h4>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Module 1 Title</label>
                          <input
                            value={mod1Title}
                            onChange={(e) => setMod1Title(e.target.value)}
                            placeholder="e.g. Module 1: Introduction"
                            className="w-full border border-slate-200 hover:border-slate-350 focus:border-primary rounded-xl p-3 text-xs font-semibold bg-white outline-none transition-all"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Module 1 Duration</label>
                          <input
                            value={mod1Duration}
                            onChange={(e) => setMod1Duration(e.target.value)}
                            placeholder="e.g. Week 1"
                            className="w-full border border-slate-200 hover:border-slate-350 focus:border-primary rounded-xl p-3 text-xs font-semibold bg-white outline-none transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Module 1 Topics (Comma or newline separated)</label>
                        <textarea
                          value={mod1Topics}
                          onChange={(e) => setMod1Topics(e.target.value)}
                          placeholder="Zero-Shot vs Few-Shot Learning&#10;Role Prompting & Context Setting&#10;Avoiding Hallucinations"
                          rows={3}
                          className="w-full border border-slate-200 hover:border-slate-350 focus:border-primary rounded-xl p-3 text-xs font-semibold bg-white outline-none transition-all resize-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Module 1 Practical Project</label>
                        <input
                          value={mod1Project}
                          onChange={(e) => setMod1Project(e.target.value)}
                          placeholder="e.g. Create a Personalized AI Study Buddy"
                          className="w-full border border-slate-200 hover:border-slate-350 focus:border-primary rounded-xl p-3 text-xs font-semibold bg-white outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Module 2 */}
                    <div className="border-t border-slate-100 pt-4 space-y-3">
                      <h4 className="text-xs font-extrabold text-primary uppercase tracking-wide">Module 2 Specifications</h4>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Module 2 Title</label>
                          <input
                            value={mod2Title}
                            onChange={(e) => setMod2Title(e.target.value)}
                            placeholder="e.g. Module 2: Advanced Topics"
                            className="w-full border border-slate-200 hover:border-slate-350 focus:border-primary rounded-xl p-3 text-xs font-semibold bg-white outline-none transition-all"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Module 2 Duration</label>
                          <input
                            value={mod2Duration}
                            onChange={(e) => setMod2Duration(e.target.value)}
                            placeholder="e.g. Week 2"
                            className="w-full border border-slate-200 hover:border-slate-350 focus:border-primary rounded-xl p-3 text-xs font-semibold bg-white outline-none transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Module 2 Topics (Comma or newline separated)</label>
                        <textarea
                          value={mod2Topics}
                          onChange={(e) => setMod2Topics(e.target.value)}
                          placeholder="Chain-of-Thought (CoT) Reasoning&#10;ReAct Framework&#10;Iterative Refinement Techniques"
                          rows={3}
                          className="w-full border border-slate-200 hover:border-slate-350 focus:border-primary rounded-xl p-3 text-xs font-semibold bg-white outline-none transition-all resize-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Module 2 Practical Project (Optional)</label>
                        <input
                          value={mod2Project}
                          onChange={(e) => setMod2Project(e.target.value)}
                          placeholder="e.g. Build an Autonomous Agent"
                          className="w-full border border-slate-200 hover:border-slate-350 focus:border-primary rounded-xl p-3 text-xs font-semibold bg-white outline-none transition-all"
                        />
                      </div>
                    </div>

                  </div>
                )}
              </div>

              {error && (
                <div className="bg-red-50 text-red-600 border border-red-150 p-4 rounded-xl text-xs font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">error</span>
                  <span>{error}</span>
                </div>
              )}
              {success && (
                <div className="bg-emerald-50 text-emerald-700 border border-emerald-150 p-4 rounded-xl text-xs font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">check_circle</span>
                  <span>{success}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className={`w-full py-4.5 bg-primary text-on-primary font-bold rounded-2xl text-xs shadow-md shadow-primary/10 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  submitting ? "brightness-95 cursor-not-allowed opacity-80" : "hover:brightness-105 active:scale-[0.99]"
                }`}
              >
                <span>{submitting ? "Creating Course..." : "Publish Course Curriculum"}</span>
                <span className="material-symbols-outlined text-[16px]">publish</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Dynamic Course Directory & Preview */}
        <div className="col-span-12 xl:col-span-6 flex flex-col space-y-6">
          <div className="light-card rounded-[2.5rem] bg-white border border-slate-100 shadow-xl overflow-hidden flex flex-col flex-1">
            <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-white">
              <div>
                <h3 className="font-headline text-base font-extrabold text-on-surface">Course Directory Catalog</h3>
                <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Real-time view of active curricula</p>
              </div>
              <span className="text-xs font-extrabold bg-primary/5 text-primary px-3 py-1.5 rounded-full border border-primary/5">
                {courses.length} Courses Active
              </span>
            </div>

            {loading ? (
              <div className="p-16 flex flex-col items-center justify-center flex-1 space-y-4">
                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary"></div>
                <p className="text-xs font-bold text-slate-400">Loading catalog contents...</p>
              </div>
            ) : courses.length === 0 ? (
              <div className="p-16 flex flex-col items-center justify-center text-center flex-1 space-y-4">
                <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
                  <span className="material-symbols-outlined text-[32px]">menu_book</span>
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-extrabold text-slate-800">No active courses</h4>
                  <p className="text-xs text-slate-400 max-w-sm">
                    Publish your first course using the form to populate the catalog.
                  </p>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 max-h-[750px] overflow-y-auto scrollbar-none flex-1 p-2 space-y-2">
                {courses.map((course) => (
                  <div
                    key={course.id}
                    className="p-5 flex gap-4 hover:bg-slate-50/50 transition-all rounded-[1.5rem] border border-transparent hover:border-slate-100 group"
                  >
                    <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-slate-100 shadow-sm relative bg-slate-50">
                      <img
                        alt={course.title}
                        className="w-full h-full object-cover"
                        src={course.image}
                      />
                    </div>

                    <div className="flex-1 min-w-0 space-y-2 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-4">
                          <h4 className="text-xs font-bold text-on-surface truncate pr-2 group-hover:text-primary transition-colors">
                            {course.title}
                          </h4>
                          <span className="material-symbols-outlined text-[16px] text-primary shrink-0">
                            {course.badgeIcon}
                          </span>
                        </div>
                        
                        <p className="text-[10px] text-slate-400 font-bold flex items-center gap-1.5 mt-0.5">
                          <span>{course.instructor}</span>
                          <span className="text-[6px] opacity-40">•</span>
                          <span className="px-2 py-0.5 bg-slate-100 rounded text-slate-600 text-[9px] uppercase tracking-wider">{course.category}</span>
                          <span className="text-[6px] opacity-40">•</span>
                          <span className="text-secondary font-extrabold text-[9px]">{course.level}</span>
                        </p>
                      </div>

                      <div className="flex justify-between items-center pt-2">
                        <div className="flex gap-4 text-[10px] text-slate-400 font-semibold">
                          <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">schedule</span>
                            {course.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">menu_book</span>
                            {course.lessons}
                          </span>
                        </div>
                        
                        <button
                          onClick={() => handleDelete(course.id, course.title)}
                          className="p-2 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-lg transition-all shrink-0 cursor-pointer"
                          title="Delete Course"
                        >
                          <span className="material-symbols-outlined text-[16px]">delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
