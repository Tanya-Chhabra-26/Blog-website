import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, MapPin, Coffee, Camera, Pen, Heart } from "lucide-react"
import BreadcrumbNav from "@/components/breadcrumb-nav"

export default function AboutPage() {
  const interests = [
    { name: "Travel Photography", icon: Camera },
    { name: "Creative Writing", icon: Pen },
    { name: "Coffee Culture", icon: Coffee },
    { name: "Wellness Practices", icon: Heart },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-8">
        <BreadcrumbNav />

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden">
              <img src="/about-profile.jpg" alt="Profile" className="w-full h-full object-cover" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Hi, I'm Tanya Chhabra</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Welcome to my corner of the internet! I'm a passionate storyteller, wellness enthusiast, and adventure
              seeker sharing my journey through life's beautiful moments.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-semibold mb-4">My Story</h2>
                <p className="text-gray-600 mb-4">
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ut fugit optio placeat esse, itaque molestias aperiam commodi corporis iste ea expedita maxime eum qui iusto explicabo architecto hic reprehenderit suscipit?
                </p>
                <p className="text-gray-600 mb-4">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit quos sequi laboriosam dolorem est perspiciatis velit atque consectetur nam dolores! Laboriosam tenetur inventore rerum obcaecati voluptate! Fugiat laborum veniam quae, officiis quis nisi fuga laboriosam eum ipsa cum, facilis maiores.
                </p>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <MapPin className="w-4 h-4" />
                  Based in India
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-semibold mb-4">What You'll Find Here</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">Travel Adventures</h3>
                    <p className="text-sm text-gray-600">
                      From weekend getaways to international journeys, I share travel tips and hidden gems.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">Food & Recipes</h3>
                    <p className="text-sm text-gray-600">
                      Seasonal recipes, restaurant discoveries, and the stories behind the meals we share.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">Wellness Journey</h3>
                    <p className="text-sm text-gray-600">
                      Practical tips for mindful living, self-care routines, and finding balance.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="mb-12">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold mb-6 text-center">My Interests</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {interests.map((interest, index) => {
                  const IconComponent = interest.icon
                  return (
                    <div key={index} className="text-center">
                      <div className="w-16 h-16 mx-auto mb-3 bg-blue-100 rounded-full flex items-center justify-center">
                        <IconComponent className="w-8 h-8 text-blue-600" />
                      </div>
                      <p className="text-sm font-medium text-gray-900">{interest.name}</p>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8 text-center">
              <Mail className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-4">Let's Connect</h2>
              <p className="text-gray-600 mb-6">
                I love hearing from readers! Whether you have a question, want to share your own story, or just want to
                say hello, don't hesitate to reach out.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Badge variant="outline" className="px-4 py-2">
                  tanyachhabra883@gmail.com
                </Badge>
                <Badge variant="outline" className="px-4 py-2">
                  @TanyaChhabra
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
