import { CheckIcon } from "./icons";

export const Stepper = () => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-sm">
      <div className="flex items-center">
        <div className="flex flex-col items-center relative flex-1">
          <div className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-full z-10">
            <CheckIcon />
          </div>
          <p className="text-xs text-center mt-2 font-medium text-primary">Submitted</p>
          <div className="absolute top-4 left-1/2 w-full h-1 bg-primary"></div>
        </div>
        <div className="flex flex-col items-center relative flex-1">
          <div className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-full z-10">
            <CheckIcon />
          </div>
          <p className="text-xs text-center mt-2 font-medium text-primary">In Review</p>
          <div className="absolute top-4 right-1/2 w-full h-1 bg-primary"></div>
        </div>
        <div className="flex flex-col items-center relative flex-1">
          <div className="w-8 h-8 flex items-center justify-center bg-secondary-accent text-white rounded-full z-10 ring-4 ring-primary/20">
            <span className="text-sm font-bold">3</span>
          </div>
          <p className="text-xs text-center mt-2 font-bold text-secondary-accent">Action Required</p>
          <div className="absolute top-4 right-1/2 w-full h-1 bg-gray-200"></div>
        </div>
        <div className="flex flex-col items-center relative flex-1">
          <div className="w-8 h-8 flex items-center justify-center bg-gray-200 text-gray-500 rounded-full z-10">
            <span className="text-sm font-bold">4</span>
          </div>
          <p className="text-xs text-center mt-2 text-gray-500">Processing</p>
          <div className="absolute top-4 right-1/2 w-full h-1 bg-gray-200"></div>
        </div>
        <div className="flex flex-col items-center relative">
          <div className="w-8 h-8 flex items-center justify-center bg-gray-200 text-gray-500 rounded-full z-10">
            <span className="text-sm font-bold">5</span>
          </div>
          <p className="text-xs text-center mt-2 text-gray-500">Completed</p>
        </div>
      </div>
    </div>
  );
};