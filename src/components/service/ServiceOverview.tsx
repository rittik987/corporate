// src/components/service/ServiceOverview.tsx
interface Props {
  description: string;
  features: string[];
}

export const ServiceOverview = ({ description, features }: Props) => {
  return (
    <div className="space-y-8">
      <div className="prose prose-base max-w-none prose-h3:font-heading prose-h3:text-dark-charcoal prose-p:text-dark-charcoal/90">
        <h3>What is this Service?</h3>
        <p>{description}</p>
        <h3>Benefits of this Service</h3>
        <ul className="list-disc space-y-2 pl-5">
          {features.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};