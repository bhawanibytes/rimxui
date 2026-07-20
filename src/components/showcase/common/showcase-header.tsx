interface ShowcaseHeaderProps {
  title: string;
  description: string;
}

export const ShowcaseHeader: React.FC<ShowcaseHeaderProps> = ({
  description,
  title,
}) => (
  <div className="flex flex-col gap-2">
    <h1 className="text-2xl font-semibold">{title}</h1>
    <p className="mt-2 text-lg text-muted-foreground">{description}</p>
  </div>
);
