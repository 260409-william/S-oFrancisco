import { Card, CardContent } from "@/components/ui/card"

export default function AcademicDocument() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header with school branding */}
      <div className="bg-red-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-red-600 to-red-500 opacity-90"></div>
        <div className="relative z-10 flex items-center justify-between p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center p-1">
              <img
                src="/sao-francisco-logo.png"
                alt="Escola São Francisco Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="text-sm font-medium">Escola</div>
              <div className="text-lg font-bold">São Francisco</div>
            </div>
          </div>
          <div className="text-right">
            <h1 className="text-2xl font-bold text-balance">Descobrindo os animais da Fauna brasileira</h1>
            <div className="text-sm mt-2">
              <div>Orientadora: Lúcia Medina</div>
              <div>Escola: Santa Família</div>
              <div>Turma: 310</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-6xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Introduction */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-card-foreground mb-4">Introdução</h2>
                <p className="text-foreground leading-relaxed text-pretty">
                  O Brasil é um país muito rico em animais de diferentes espécies. Em cada região, encontramos animais
                  que fazem parte da nossa natureza e ajudam a manter o equilíbrio do meio ambiente. Com este projeto,
                  os alunos do 3º ano conheceram melhor a fauna brasileira, descobriram curiosidades, aprenderam sobre
                  os habitats e entenderam a importância de preservar esses animais.
                </p>
              </CardContent>
            </Card>

            {/* Methodology */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-card-foreground mb-4">Metodologia</h2>
                <p className="text-foreground leading-relaxed text-pretty mb-4">
                  O projeto foi desenvolvido por meio de rodas de conversa, pesquisas em duplas, leitura de textos,
                  produção escrita e ilustrações. Os alunos escolheram um animal da fauna brasileira para estudar suas
                  características (habitat, alimentação e curiosidades). As atividades envolveram diferentes áreas do
                  conhecimento, como Ciências, Português, Matemática e Arte.
                </p>

                {/* Student photos grid */}
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                    <img
                      src="/brazilian-fauna-collage.jpg"
                      alt="Animais da fauna brasileira - araras, tucanos, onças e outros"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                    <img
                      src="/cerrado-animals-grid.jpg"
                      alt="Animais do Cerrado brasileiro - diversos mamíferos e aves"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Objectives */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-card-foreground mb-4">Objetivos</h2>
                <ul className="space-y-3 text-foreground">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="leading-relaxed">Identificar diferentes animais da fauna brasileira.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="leading-relaxed">
                      Conhecer as principais características (alimentação, habitat, locomoção, classificação).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="leading-relaxed">
                      Desenvolver a consciência da importância da preservação dos animais e seus ambientes.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="leading-relaxed">
                      Trabalhar leitura, escrita, oralidade e artes de forma integrada.
                    </span>
                  </li>
                </ul>

                {/* Additional student photos */}
                <div className="grid grid-cols-1 gap-3 mt-6">
                  <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                    <img
                      src="/brazilian-wildlife-collection.jpg"
                      alt="Coleção de animais brasileiros - tucanos, onças, macacos e outros"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                    <img
                      src="/brazilian-fauna-collage.jpg"
                      alt="Diversidade da fauna brasileira em habitat natural"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Conclusion */}
            <Card className="bg-red-600 text-white">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Conclusão</h2>
                <p className="leading-relaxed text-pretty">
                  Com este projeto, os alunos puderam conhecer melhor a riqueza da fauna brasileira, aprender sobre
                  diferentes espécies e compreender a importância de preservar os animais e seus habitats. Além de
                  ampliar seus conhecimentos, desenvolveram a criatividade, a pesquisa e o trabalho em grupo,
                  valorizando a natureza do nosso país.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
