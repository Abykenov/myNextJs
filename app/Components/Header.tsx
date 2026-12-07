
import Navbar from "./Navbar";

type HeaderProps = {
  title: string;
};

export default function Header({ title }: HeaderProps) {
  return (
    <header className="header">
      <h2 className="header-title">{title}</h2>
      <Navbar />
    </header>
  );
}
