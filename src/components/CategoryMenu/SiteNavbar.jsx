import { useState } from "react";
import { FONT_BODY, FONT_IMPORT_URL } from "./fonts";
import UtilityBar from "./UtilityBar";
import CategoryNav from "./CategoryNav";
import MobileDrawer from "./MobileDrawer";

export default function SiteNavbar() {
    const [openId, setOpenId] = useState(null);
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <header style={{ fontFamily: FONT_BODY }} className="">
            <style>{`
                @import url('${FONT_IMPORT_URL}');
                @keyframes dropIn {
                    from { opacity: 0; transform: translateY(-6px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @keyframes drawerIn {
                    from { transform: translateX(-100%); }
                    to   { transform: translateX(0); }
                }
                .drop-in { animation: dropIn 0.16s ease-out; }
                .drawer-in { animation: drawerIn 0.24s cubic-bezier(0.16,1,0.3,1); }
                @media (prefers-reduced-motion: reduce) {
                    .drop-in, .drawer-in { animation: none; }
                }
            `}</style>


            <div className=" bg-slate-950 text-white">
                <UtilityBar onOpenMobileMenu={() => setMobileOpen(true)} />
            </div>


            <div className="relative hidden border-b border-red-100 bg-white lg:block">
                <CategoryNav openId={openId} setOpenId={setOpenId} />
            </div>


            <MobileDrawer
                isOpen={mobileOpen}
                onClose={() => setMobileOpen(false)}
                openId={openId}
                setOpenId={setOpenId}
            />
        </header>
    );
}
