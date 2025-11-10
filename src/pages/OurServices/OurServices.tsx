import { useState } from "react";
import {
  FaWrench,
  FaPlug,
  FaTint,
  FaHammer,
  FaChevronDown,
  FaChevronUp,
  FaEdit,
  FaTrash,
  FaBan,
} from "react-icons/fa";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";

const servicesData = [
  {
    id: 1,
    name: "Electrical Services",
    icon: FaPlug,
    subServices: [
      { id: 1, name: "AC Repairing", charge: 3 },
      { id: 2, name: "Fan Repairing", charge: 6 },
      { id: 3, name: "Wiring Setup", charge: 4 },
    ],
  },
  {
    id: 2,
    name: "Plumbing Services",
    icon: FaTint,
    subServices: [
      { id: 1, name: "Leak Fixing", charge: 5 },
      { id: 2, name: "Pipe Installation", charge: 8 },
      { id: 3, name: "Drain Cleaning", charge: 4 },
    ],
  },
  {
    id: 3,
    name: "Mechanical Services",
    icon: FaWrench,
    subServices: [
      { id: 1, name: "Machine Maintenance", charge: 7 },
      { id: 2, name: "Part Replacement", charge: 5 },
    ],
  },
  {
    id: 4,
    name: "Carpentry Services",
    icon: FaHammer,
    subServices: [
      { id: 1, name: "Furniture Repair", charge: 6 },
      { id: 2, name: "Wood Polishing", charge: 3 },
    ],
  },
];

const OurServices = () => {
  const [expanded, setExpanded] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpanded(expanded === id ? null : id);
  };

  return (
    <div>
      <PageMeta
        title="Our Services | TailAdmin Dashboard"
        description="Overview of all active services provided to our customers."
      />
      <PageBreadcrumb pageTitle="Our Services" />

      <div className="min-h-screen rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
        <div className="mx-auto w-full max-w-[630px] text-center mb-10">
          <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
            The Services We’re Providing Right Now!
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 sm:text-base">
            Here’s a quick overview of the active services and features currently available for our customers.
          </p>
        </div>

        {/* Services List */}
        <div className="grid gap-6 md:grid-cols-2">
          {servicesData.map((service) => {
            const Icon = service.icon;
            const isOpen = expanded === service.id;
            return (
              <div
                key={service.id}
                className="border border-gray-300 dark:border-gray-700 rounded-xl p-5 shadow-sm transition-all"
              >
                <div
                  className="flex items-center justify-between cursor-pointer"
                  onClick={() => toggleExpand(service.id)}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-6 h-6 text-gray-600" />
                    <h4 className="font-medium text-gray-800 dark:text-gray-200">
                      {service.name}
                    </h4>
                  </div>
                  {isOpen ? (
                    <FaChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <FaChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </div>

                {/* Sub-services */}
                {isOpen && (
                  <div className="mt-4 space-y-3 border-t border-gray-200 dark:border-gray-700 pt-4">
                    {service.subServices.map((sub) => (
                      <div
                        key={sub.id}
                        className="flex items-center justify-between text-sm text-gray-700 dark:text-gray-300"
                      >
                        <div className="flex flex-col">
                          <span className="font-medium">{sub.name}</span>
                          <span className="text-xs text-gray-500">
                            Charges: {sub.charge}%
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            title="Edit"
                            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
                          >
                            <FaEdit className="w-4 h-4" />
                          </button>
                          <button
                            title="Disable"
                            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
                          >
                            <FaBan className="w-4 h-4" />
                          </button>
                          <button
                            title="Delete"
                            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
                          >
                            <FaTrash className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default OurServices;
