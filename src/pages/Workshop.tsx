import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import gingerBread from "../assets/bonhommes-pain-epices-sans-gluten.jpg";
import crumble from "../assets/crumble.jpg";
import blondie from "../assets/blondie.jpg"


export const workshopsData = [
  {
    id: 'christmas-gingerbreads',
    title: 'Gingerbread Men',
    image: gingerBread,
    description: 'Plongez vos enfants dans la magie de Noël en préparant de délicieux bonhommes en pain d\'épices ! Dans cet atelier 100% en anglais, les enfants découvrent la culture anglo-saxonne tout en s\'amusant. Ils malaxent la pâte épicée, découpent leurs bonhommes, et les décorent avec des glaçages colorés. Un moment convivial où cuisine et anglais se mélangent naturellement ! Chaque enfant repart avec ses créations et un livret d\'activités.',
    dates: [
      'Mercredi 17 décembre 2025 - 14h30',
      'Mardi 23 décembre 2025 - 10h30',
      'Mardi 30 décembre 2025 - 10h30',
    ],
    available: false,
    season: 'Décembre 2025',
  },
  {
    id: 'blondie',
    title: 'Blondie : la version cookie du brownie',
    image: blondie, 
    description: 'Venez découvrir ce gâteau américain, classique des cafés et goûters outre-atlantique. Cousin du brownie, similaire à un cookie géant au coeur moelleux. Sans cacao, avec des noix et des pépites de chocolat blanc ou de caramel.',
    available: true,
    season: 'Février 2026',
    dates: [
      'Lundi 23 février  2026 - 10h30',
      'Mardi 24 février 2026 - 10h30',
      'Mercredi 25 février 2026 - 10h30',
    ],
  },
 
];

const WorkShop = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-200">
      <section className="pt-28 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Nos Ateliers
          </h1>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {workshopsData.map((workshop) => {
              const CardContent = (
                <div className="flex items-center">
                  <div className="w-32 h-24 flex-shrink-0 overflow-hidden bg-gray-200">
                    <img
                      src={workshop.image}
                      alt={workshop.title}
                      className={`w-full h-full object-cover transition-transform duration-300 ${
                        workshop.available ? 'group-hover:scale-110' : 'grayscale opacity-50'
                      }`}
                    />
                  </div>
                  <div className="flex-1 flex items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className={`text-xl md:text-2xl font-bold transition-colors ${
                        workshop.available 
                          ? 'text-gray-800 group-hover:text-red-600' 
                          : 'text-gray-400'
                      }`}>
                        {workshop.title}
                      </h3>
                      <span className={`text-sm font-semibold ${
                        workshop.available ? 'text-blue-800' : 'text-gray-400'
                      }`}>
                        {workshop.season}
                      </span>
                      {!workshop.available && (
                        <span className="text-xs font-semibold text-gray-500 bg-gray-200 px-2 py-1 rounded">
                          Bientôt disponible
                        </span>
                      )}
                    </div>
                    <ChevronRight className={`h-6 w-6 flex-shrink-0 ml-4 transition-all ${
                      workshop.available 
                        ? 'text-gray-400 group-hover:text-red-600 group-hover:translate-x-1' 
                        : 'text-gray-300'
                    }`} />
                  </div>
                </div>
              );

              return workshop.available ? (
                <Link
                  key={workshop.id}
                  to={`/ateliers/${workshop.id}`}
                  className="group block bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-200 hover:scale-[1.02] overflow-hidden"
                >
                  {CardContent}
                </Link>
              ) : (
                <div
                  key={workshop.id}
                  className="block bg-gray-100 rounded-lg shadow-md overflow-hidden cursor-not-allowed opacity-75"
                >
                  {CardContent}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default WorkShop;