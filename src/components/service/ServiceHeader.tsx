// src/components/service/ServiceHeader.tsx
interface Props {
  name: string;
  description: string;
}

export const ServiceHeader = ({ name, description }: Props) => {
  return (
    <div className="mb-8">
      <h1 className="font-heading text-3xl font-extrabold tracking-tight text-dark-charcoal md:text-4xl">
        {name}
      </h1>
      <p className="mt-3 text-base font-normal leading-normal text-dark-charcoal/70">
        {description}
      </p>
    </div>
  );
};