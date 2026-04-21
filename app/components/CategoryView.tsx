import { ChevronRight, LayoutGrid } from "lucide-react"

const CategoryView = ({categories, onSelect, userName}: {categories: any[], onSelect: (category: any) => void, userName: string}) => {
    return (
        <div className="min-h-screen bg-slate-100 p-4 md:p-12">
            <div className="max-w-4xl mx-auto">
            <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Halo, {userName}</h2>
            <p className="text-slate-500 mb-8 font-medium">Pilih Topik Kuis Dibawah Ini</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {categories.map((category) => (
                <button key={category.id} onClick={() => onSelect(category)} 
                className="bg-white p-6 text-start rounded-2xl shadow-sm border border-slate-100 hover:bg-blue-50 hover:text-blue-300 hover:shadow-lg hover:border-blue-100 transition-all group flex items-center justify-between"
                >
                    <div className="flex items-center gap-4">
                        <div className="bg-slate-50 p-3 rounded-xl group-hover:bg-blue-50 transition-color">
                            <LayoutGrid className="w-6 h-6 text-blue-600 group-hover:text-blue-700"/>
                        </div>
                        <span className="font-medium text-slate-700 group-hover:text-blue-900 line-clamp-1">{category.name}</span> 
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-blue-500"/>
                </button>
            ))}
            </div>
            </div>
        </div>
    )
};

export default CategoryView;