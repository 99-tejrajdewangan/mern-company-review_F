import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaCalendarAlt, FaCity, FaStar, FaEye } from "react-icons/fa";
import { format } from "date-fns";

const CompanyCard = ({ company }) => {
  const avgRating = company.averageRating || 0;
  const fullStars = Math.round(avgRating);

  return (
    <div className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
      <div className="p-5 md:p-6">
        <div className="flex flex-col md:flex-row gap-5">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center overflow-hidden shadow-inner">
              <img
                src={company.logo}
                alt={company.name}
                className="w-16 h-16 object-cover rounded-lg"
                onError={(e) =>
                  (e.target.src = "https://via.placeholder.com/80?text=Logo")
                }
              />
            </div>
          </div>
          
          {/* Content */}
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                  {company.name}
                </h3>
                <p className="text-sm text-slate-500 mt-1 flex items-center gap-1">
                  <FaMapMarkerAlt className="text-indigo-400 text-xs" />
                  {company.location}, {company.city}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 bg-amber-50 rounded-full px-3 py-1.5 shadow-sm">
                <span className="font-bold text-amber-700">{avgRating.toFixed(1)}</span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`w-3.5 h-3.5 ${i < fullStars ? "text-amber-400" : "text-slate-300"}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <p className="text-slate-600 mt-3 text-sm leading-relaxed line-clamp-2">
              {company.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-full">
                <FaCity className="text-indigo-400" /> {company.city}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-full">
                <FaCalendarAlt className="text-indigo-400" />
                {format(new Date(company.foundedOn), "dd MMM yyyy")}
              </span>
            </div>

            <div className="mt-5">
              <Link
                to={`/company/${company._id}`}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-600 hover:shadow-md"
              >
                <FaEye className="text-sm" />
                Detail Review
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyCard;