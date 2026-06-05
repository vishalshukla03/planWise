export default function Loading() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen gap-5">
            <div className="w-12 h-12 rounded-full border-[3px] border-gray-200 border-t-gray-800 animate-spin" />
            <p className="text-sm text-gray-400 tracking-wide">Loading...</p>
        </div>
    );
}