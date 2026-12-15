import Logo from "../assets/app_logo.svg";

export default function AppLogo({ className }: { className?: string }) {
  return <img src={Logo} alt="" className={className} />
}
