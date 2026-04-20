interface HeaderProps{
  title: string;
  description?: string;
};

const Header = ({ title, description } : HeaderProps) => {
  return (
    <div className="mb-8">
      <h1
        className="text-3xl font-bold -tracking-tight text-stone-900"
        data-testid="page-title"
      >
        {title}
      </h1>

      {description && (
        <p className="text-sm text-stone-600 mt-2">
          {description}
        </p>
      )}
    </div>
  );
};

export default Header;