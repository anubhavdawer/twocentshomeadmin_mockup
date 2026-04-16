import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Package, DollarSign, TrendingUp } from "lucide-react";

const stats = [
  {
    title: "Total Users",
    value: "2,847",
    change: "+12.5%",
    icon: Users,
  },
  {
    title: "Total Listings",
    value: "1,234",
    change: "+8.2%",
    icon: Package,
  },
  {
    title: "Total Revenue",
    value: "$128,450",
    change: "+23.1%",
    icon: DollarSign,
  },
  {
    title: "Active Listings",
    value: "892",
    change: "+4.3%",
    icon: TrendingUp,
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your marketplace performance
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground">
                {stat.value}
              </div>
              <p className="text-xs text-accent">{stat.change} from last month</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground">Recent Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              {[
                { name: "Sarah Johnson", email: "sarah@example.com", date: "2 hours ago" },
                { name: "Mike Chen", email: "mike@example.com", date: "5 hours ago" },
                { name: "Emily Davis", email: "emily@example.com", date: "1 day ago" },
              ].map((user) => (
                <div
                  key={user.email}
                  className="flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-card-foreground">
                      {user.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {user.date}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground">Recent Listings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              {[
                { title: "Vintage Camera", price: "$299", status: "Active" },
                { title: "Leather Jacket", price: "$189", status: "Active" },
                { title: "Gaming Console", price: "$450", status: "Inactive" },
              ].map((listing) => (
                <div
                  key={listing.title}
                  className="flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-card-foreground">
                      {listing.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {listing.price}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "text-xs px-2 py-1 rounded-full",
                      listing.status === "Active"
                        ? "bg-accent/20 text-accent"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {listing.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
