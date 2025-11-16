import { BackArrowIcon } from "@/components/icons";
import { Stepper } from "@/components/stepper";
import { ActionRequiredCard } from "@/components/action-required-card";
import { ApplicationSummary } from "@/components/application-summary";
import { AttachedDocuments } from "@/components/attached-documents";
import { CommunicationLog } from "@/components/communication-log";

export default function ApplicationDetailsPage({ params }: { params: { id: string } }) {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-8">
      <div>
        <a className="text-sm font-medium text-gray-600 hover:text-primary transition-colors flex items-center gap-1 mb-2" href="/dashboard">
          <BackArrowIcon />
          Back
        </a>
        <h2 className="text-3xl lg:text-4xl font-display font-bold text-content-text tracking-tight">Application for Business License</h2>
      </div>
      <Stepper />
      <ActionRequiredCard />
      <ApplicationSummary />
      <AttachedDocuments />
      <CommunicationLog />
    </div>
  );
}