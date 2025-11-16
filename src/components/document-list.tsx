import {
    PdfIcon,
    DocIcon,
    ZipIcon,
    DownloadIcon,
    ViewIcon,
    UploadIcon,
    AddIcon,
  } from "./icons";

  export const DocumentList = () => {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="mb-4 text-lg font-semibold text-gray-800 font-poppins">
            Startup India Application (#SI-1023)
          </h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 items-center gap-4 rounded-lg bg-white p-4 shadow-sm sm:grid-cols-3 md:grid-cols-4">
              <div className="flex items-center gap-3 font-medium text-gray-800">
                <PdfIcon />
                <span>Business_Plan_v3.pdf</span>
              </div>
              <p className="text-sm text-gray-500 sm:text-center">PDF</p>
              <p className="text-sm text-gray-500 sm:text-center">
                Oct 26, 2023
              </p>
              <div className="flex justify-start sm:justify-end">
                <button className="flex h-9 items-center justify-center gap-2 rounded-md bg-secondary-accent px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90">
                  <DownloadIcon />
                  Download
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 items-center gap-4 rounded-lg bg-white p-4 shadow-sm sm:grid-cols-3 md:grid-cols-4">
              <div className="flex items-center gap-3 font-medium text-gray-800">
                <DocIcon />
                <span>Pitch_Deck_Final.docx</span>
              </div>
              <p className="text-sm text-gray-500 sm:text-center">DOCX</p>
              <p className="text-sm text-gray-500 sm:text-center">
                Oct 22, 2023
              </p>
              <div className="flex justify-start sm:justify-end">
                <button className="flex h-9 items-center justify-center gap-2 rounded-md bg-secondary-accent px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90">
                  <ViewIcon />
                  View
                </button>
              </div>
            </div>
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-lg font-semibold text-gray-800 font-poppins">
            General Documents
          </h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 items-center gap-4 rounded-lg bg-white p-4 shadow-sm sm:grid-cols-3 md:grid-cols-4">
              <div className="flex items-center gap-3 font-medium text-gray-800">
                <ZipIcon />
                <span>Company_Incorporation_Kit.zip</span>
              </div>
              <p className="text-sm text-gray-500 sm:text-center">ZIP</p>
              <p className="text-sm text-gray-500 sm:text-center">
                Sep 15, 2023
              </p>
              <div className="flex justify-start sm:justify-end">
                <button className="flex h-9 items-center justify-center gap-2 rounded-md bg-secondary-accent px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90">
                  <DownloadIcon />
                  Download
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-10">
          <h2 className="mb-4 text-lg font-semibold text-gray-800 font-poppins">
            MSME Registration
          </h2>
          <div className="rounded-lg border-2 border-dashed border-gray-300 bg-white p-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
              <UploadIcon />
            </div>
            <h3 className="mt-4 text-lg font-medium text-gray-900">
              No documents found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Get started by uploading your first document for this application.
            </p>
            <div className="mt-6">
              <button className="flex h-10 items-center justify-center gap-2 rounded-md bg-secondary-accent px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90">
                <AddIcon />
                Upload Document
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };