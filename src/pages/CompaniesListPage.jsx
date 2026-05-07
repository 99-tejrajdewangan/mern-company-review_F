import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getCompanies } from "../store/companySlice";
import CompanyCard from "../components/CompanyCard";
import Loader from "../components/Loader";
import { FaSearch, FaCity, FaSort, FaArrowRight, FaPlus, FaBuilding, FaStar } from "react-icons/fa";

const CompaniesListPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { companies, loading } = useSelector((state) => state.companies);
  const { user } = useSelector((state) => state.auth);
  const [nameFilter, setNameFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [sortBy, setSortBy] = useState("name");

  useEffect(() => {
    dispatch(getCompanies({ name: nameFilter, city: cityFilter }));
  }, [dispatch, nameFilter, cityFilter]);

  const handleSearch = () => {
    dispatch(getCompanies({ name: nameFilter, city: cityFilter }));
  };

  const handleAddCompany = () => {
    if (user) {
      navigate("/add-company");
    } else {
      navigate("/login");
    }
  };

  const sortedCompanies = [...companies].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }
    return (b.averageRating || 0) - (a.averageRating || 0);
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-8 text-white shadow-2xl">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-sm font-medium tracking-wide">
              <FaStar className="text-yellow-300" />
              <span>Trusted reviews by real users</span>
            </div>
            <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Discover & rate <br />top companies
            </h1>
            <p className="mt-4 text-lg text-white/80 max-w-xl">
              Search local businesses, compare ratings, and share your experience with the community.
            </p>
          </div>
          <button
            onClick={handleAddCompany}
            className="inline-flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur-sm px-7 py-4 text-base font-semibold text-slate-900 shadow-xl transition-all hover:scale-105 hover:bg-white active:scale-95"
          >
            <FaPlus className="text-indigo-600" />
            Add Your Company
          </button>
        </div>
      </section>

      {/* Filters & Sort Section */}
      <div className="grid gap-6 lg:grid-cols-[1fr_auto]">
        {/* Search Filter Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
              <input
                type="text"
                value={nameFilter}
                onChange={(e) => setNameFilter(e.target.value)}
                placeholder="Search by company name..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 py-3.5 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
            <div className="relative md:w-64">
              <FaCity className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
              <select
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 py-3.5 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 appearance-none cursor-pointer"
              >
                <option value="">All Cities</option>
                <option value="Indore">Indore</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Pune">Pune</option>
              </select>
            </div>
            <button
              onClick={handleSearch}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              <FaSearch className="text-sm" />
              Find Company
            </button>
          </div>
        </div>

        {/* Sort & Count Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 min-w-[180px]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-500 font-medium">Results</p>
              <p className="text-3xl font-bold text-slate-800">{sortedCompanies.length}</p>
            </div>
            <div className="relative w-40">
              <FaSort className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-8 pr-3 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 cursor-pointer"
              >
                <option value="name">Name A-Z</option>
                <option value="rating">Rating High-Low</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Companies List */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FaBuilding className="text-indigo-500" />
            <h2 className="text-xl font-bold text-slate-800">Found {sortedCompanies.length} companies</h2>
          </div>
          <div className="inline-flex items-center gap-2 text-sm text-slate-500 bg-slate-50 px-4 py-2 rounded-full">
            <FaArrowRight className="text-xs" />
            <span>Showing verified listings</span>
          </div>
        </div>

        <div className="p-6">
          {loading ? (
            <Loader />
          ) : sortedCompanies.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 text-slate-400 mb-4">
                <FaBuilding className="text-2xl" />
              </div>
              <h3 className="text-lg font-medium text-slate-800">No companies found</h3>
              <p className="text-slate-500 mt-1">Try adjusting your search or add a new company</p>
            </div>
          ) : (
            <div className="space-y-5">
              {sortedCompanies.map((company) => (
                <CompanyCard key={company._id} company={company} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompaniesListPage;