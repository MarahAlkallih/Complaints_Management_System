export const Data = [
    {
        name: "الصفحة الرئيسية",
        link: "/",
        roles: ["admin", "employee"], // مسموح للكل
    },
    {
        name: "الوزارات",
        link: "/government",
        roles: ["admin"],
    },
    {
        name: "الموظفين",
        link: "/employees",
        roles: ["admin"],
    },
    {
        name: "Logs",
        link: "/logs",
        roles: ["admin"],
    },
    {
        name:"الشكاوي",
        link:"/complaints",
        roles:["admin","employee"]
    }
];
