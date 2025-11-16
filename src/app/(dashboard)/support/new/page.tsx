import { UploadIcon } from "@/components/icons";

export default function CreateNewIssuePage() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">
      <div className="mb-8">
        <h2 className="font-display text-2xl md:text-3xl font-semibold text-gray-900">
          Create New Issue
        </h2>
        <p className="text-gray-500 mt-1">
          Fill out the form below to submit a new support ticket.
        </p>
      </div>
      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              className="block text-sm font-medium text-gray-700 pb-2"
              htmlFor="subject"
            >
              Subject
            </label>
            <input
              className="form-input w-full rounded-lg border-gray-300 focus:border-secondary-accent focus:ring-secondary-accent focus:ring-opacity-50"
              id="subject"
              placeholder="e.g., Unable to login"
              type="text"
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-gray-700 pb-2"
              htmlFor="category"
            >
              Category
            </label>
            <select
              className="form-select w-full rounded-lg border-gray-300 focus:border-secondary-accent focus:ring-secondary-accent focus:ring-opacity-50"
              id="category"
            >
              <option>Select a category</option>
              <option value="technical">Technical Issue</option>
              <option value="billing">Billing Query</option>
              <option value="feature">Feature Request</option>
              <option value="general">General Inquiry</option>
            </select>
          </div>
        </div>
        <div>
          <label
            className="block text-sm font-medium text-gray-700 pb-2"
            htmlFor="description"
          >
            Description
          </label>
          <textarea
            className="form-textarea w-full rounded-lg border-gray-300 focus:border-secondary-accent focus:ring-secondary-accent focus:ring-opacity-50"
            id="description"
            placeholder="Please provide a detailed description of your issue..."
            rows={6}
          ></textarea>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 pb-2">
            Attachment
          </label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg">
            <div className="space-y-1 text-center">
              <div className="mx-auto text-4xl text-gray-400">
                <UploadIcon />
              </div>
              <div className="flex text-sm text-gray-600">
                <label
                  className="relative cursor-pointer bg-white rounded-md font-medium text-secondary-accent hover:text-secondary-accent/90 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-secondary-accent"
                  htmlFor="file-upload"
                >
                  <span>Upload a file</span>
                  <input
                    className="sr-only"
                    id="file-upload"
                    name="file-upload"
                    type="file"
                  />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
            </div>
          </div>
        </div>
        <div className="flex justify-end items-center gap-4 pt-4">
          <button
            className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            type="button"
          >
            Cancel
          </button>
          <button
            className="px-6 py-2.5 text-sm font-medium text-white bg-secondary-accent hover:bg-secondary-accent/90 rounded-lg transition-colors"
            type="submit"
          >
            Submit Issue
          </button>
        </div>
      </form>
    </div>
  );
}