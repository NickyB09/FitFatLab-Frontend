import { Outlet } from 'react-router-dom';

export function AuthLayout() {
  return (
    <div className="ff-page-shell relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute right-[-8rem] top-[-6rem] h-[36rem] w-[36rem] rounded-full bg-ff-primary/8 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-4rem] left-[-4rem] h-[24rem] w-[24rem] rounded-full bg-ff-primary/8 blur-3xl" />
      <Outlet />
    </div>
  );
}
