import Logo from "../assets/react.svg";

const Header = () => {
  return (
    <header>
      <img src={Logo} alt="logo" width="40" />
      <a href="/">Home</a>
    </header>
  );
};

export default Header;
