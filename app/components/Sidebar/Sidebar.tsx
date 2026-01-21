"use client";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: string[];
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-40"
        />
      )}

      {/* Sidebar Drawer */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-white z-50
        transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="font-bold text-lg">Menu</h2>
          <button onClick={onClose} className="text-xl">✕</button>
        </div>

        {/* Menu */}
        <ul className="p-4 space-y-4 font-medium">
          <li>Home</li>
          <li>Politics</li>
          <li>News</li>
          <li>Business</li>
          <li>Culture</li>
          <li>National</li>
          <li>Sports</li>
          <li>Lifestyle</li>
          <li>Travel</li>
          <li>Opinion</li>
        </ul>
      </aside>
    </>
  );
}
