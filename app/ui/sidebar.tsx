import NavLinks from './nav-links';

export default function SideNav() {
  return (
    <aside className="flex h-screen flex-col w-56 bg-white border-r border-gray-200 p-6">
      <h1 className="text-2xl font-bold text-blue-600 mb-8">Acme</h1>
      <NavLinks />
    </aside>
  );
}
