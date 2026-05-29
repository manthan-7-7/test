type Props = {
  title: string;
  progress: number;
};

export default function CourseCard({
  title,
  progress,
}: Props) {
  return (
    <div className="bg-white rounded-3xl p-6 border shadow-sm">
      <h3 className="font-bold text-xl mb-4">
        {title}
      </h3>

      <div className="w-full h-3 bg-slate-200 rounded-full">
        <div
          className="h-3 bg-blue-600 rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-3 text-slate-500">
        {progress}% completed
      </p>
    </div>
  );
}