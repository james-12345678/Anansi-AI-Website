import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";
import {
  Trophy,
  Users,
  BookOpen,
  MessageSquare,
  Zap,
  Sparkles,
  Award,
  Crown,
  Calendar,
  Target,
  Clock,
  TrendingUp,
  CheckCircle,
  Star,
  Loader2,
  AlertCircle,
} from "lucide-react";

interface ApiMilestone {
  id: string;
  week: number;
  topic: string;
  description: string;
  phase: "autobiography" | "biography";
  completed: boolean;
  completedAt?: string;
  progress?: number;
}

const Milestones = () => {
  // State for API data
  const [milestones, setMilestones] = useState<ApiMilestone[]>([]);
  const [loading, setLoading] = useState(false);
  const [showApiMilestones, setShowApiMilestones] = useState(false);

  // Admin dummy data - simulating current week 1
  const currentWeek = 1;
  const totalWeeks = 9;

  // Debug logging
  console.log('Milestones component mounted/rendered');

  // Static twin data
  const twinData = {
    name: "Alex Learning Twin",
    accuracy: 78,
    totalInteractions: 342,
    weeklyProgress: 85,
    currentStreak: 12,
    completedTasks: 47,
    totalTasks: 65,
    timeSpent: "4.5 hrs",
    focusArea: "Critical Thinking",
    learningStyle: "Visual & Interactive",
    strengths: ["Problem Solving", "Creative Expression", "Digital Collaboration"],
    nextGoal: "Master independent decision-making patterns"
  };

  // Fetch milestones from API
  const fetchMilestones = async () => {
    try {
      setLoading(true);

      // Get stored user data for authentication context
      const storedUser = localStorage.getItem("user");
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      };

      // Add authorization header if user is logged in
      if (storedUser) {
        try {
          const user = JSON.parse(storedUser);
          headers['Authorization'] = `Bearer user-${user.id}`;
        } catch (e) {
          console.warn('Failed to parse stored user data');
        }
      }

      const response = await fetch('/anansiai/api/biography-milestones', {
        method: 'GET',
        headers,
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} - ${response.statusText}`);
      }

      const data = await response.json();

      // Map API data to our interface
      const mappedMilestones: ApiMilestone[] = data.map((item: any) => ({
        id: item.id || `milestone_${item.week}`,
        week: item.week,
        topic: item.topic || item.title,
        description: item.description,
        phase: item.phase || "autobiography",
        completed: item.completed || false,
        completedAt: item.completedAt,
        progress: item.progress || 0,
      }));

      setMilestones(mappedMilestones);
      setShowApiMilestones(true);
    } catch (err) {
      console.error('Failed to fetch milestones:', err);
      alert('Failed to load milestones from database. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Icon mapping for milestones
  const getIconForWeek = (week: number) => {
    const iconMap = {
      1: Users,
      2: BookOpen,
      3: Zap,
      4: MessageSquare,
      5: Zap,
      6: Sparkles,
      7: Users,
      8: Award,
      9: Crown,
    };
    return iconMap[week as keyof typeof iconMap] || Target;
  };

  // Color mapping for milestones
  const getColorForWeek = (week: number) => {
    const colorMap = {
      1: "from-blue-500 to-cyan-500",
      2: "from-green-500 to-emerald-500",
      3: "from-purple-500 to-pink-500",
      4: "from-orange-500 to-red-500",
      5: "from-indigo-500 to-blue-500",
      6: "from-cyan-500 to-blue-500",
      7: "from-green-500 to-teal-500",
      8: "from-purple-500 to-indigo-500",
      9: "from-yellow-500 to-orange-500",
    };
    return colorMap[week as keyof typeof colorMap] || "from-gray-500 to-gray-600";
  };

  // Static fallback milestones data with only topic and description
  const staticMilestones: ApiMilestone[] = [
    {
      id: "milestone_1",
      week: 1,
      topic: "Foundational Self-Awareness",
      description: "Build personal values foundation through reflection and self-discovery exercises.",
      phase: "autobiography",
      completed: false,
    },
    {
      id: "milestone_2",
      week: 2,
      topic: "Learning Profile",
      description: "Identify personal learning style, preferences, and knowledge gaps through interactive assessments.",
      phase: "autobiography",
      completed: false,
    },
    {
      id: "milestone_3",
      week: 3,
      topic: "Independent Thinking & Choice",
      description: "Develop critical thinking and decision-making skills through practical challenges.",
      phase: "autobiography",
      completed: false,
    },
    {
      id: "milestone_4",
      week: 4,
      topic: "Expression & Communication",
      description: "Practice effective communication through writing, speaking, and creative expression.",
      phase: "autobiography",
      completed: false,
    },
    {
      id: "milestone_5",
      week: 5,
      topic: "Digital Performance",
      description: "Complete hands-on projects using AI tools and technology collaboration.",
      phase: "autobiography",
      completed: false,
    },
    {
      id: "milestone_6",
      week: 6,
      topic: "Reflection & Revision",
      description: "Review progress and refine learning approach based on experience and feedback.",
      phase: "biography",
      completed: false,
    },
    {
      id: "milestone_7",
      week: 7,
      topic: "Collaboration & Feedback",
      description: "Practice giving and receiving constructive feedback in collaborative environments.",
      phase: "biography",
      completed: false,
    },
    {
      id: "milestone_8",
      week: 8,
      topic: "Task Mastery",
      description: "Demonstrate competency through comprehensive multi-day projects and challenges.",
      phase: "biography",
      completed: false,
    },
    {
      id: "milestone_9",
      week: 9,
      topic: "Showcase & Portfolio",
      description: "Present final work and create a comprehensive portfolio of learning achievements.",
      phase: "biography",
      completed: false,
    },
  ];

  // Use API milestones if available, otherwise use static data
  const activeMilestones = showApiMilestones && milestones.length > 0 ? milestones : staticMilestones;
  const currentMilestone = activeMilestones.find(m => m.week === currentWeek) || activeMilestones[0];
  const completedWeeks = activeMilestones.filter((m) => m.completed).length;
  const progressPercentage = (completedWeeks / totalWeeks) * 100;

  // Static analytics based on twin data
  const analytics = {
    tasksCompleted: twinData.completedTasks,
    totalTasks: twinData.totalTasks,
    twinAccuracy: twinData.accuracy,
    weeklyProgress: twinData.weeklyProgress,
    streakDays: twinData.currentStreak,
    timeSpent: twinData.timeSpent,
    focusArea: twinData.focusArea,
    insights: twinData.nextGoal,
  };


  return (
    <div className="space-y-3 sm:space-y-4 lg:space-y-6 max-w-full mobile-scroll-safe">
      {/* Header */}
      <div className="mb-4 sm:mb-6">
        <h1 className="text-sm sm:text-base font-bold mb-2 flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-electric-teal to-cyber-blue bg-clip-text text-transparent">
          <Trophy className="h-5 w-5 sm:h-6 sm:w-6 text-electric-teal" />
          Week {currentWeek} Milestone
        </h1>
        <p className="text-xs text-gray-800 dark:text-gray-200 font-medium">
          {currentMilestone.phase === "autobiography"
            ? "Autobiography Phase"
            : "Biography Phase"}
        </p>
      </div>

      <div className="mb-3">
        <button
          onClick={fetchMilestones}
          disabled={loading}
          className="px-4 py-2 bg-electric-teal text-white rounded-lg text-xs font-medium hover:bg-electric-teal/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="h-3 w-3 animate-spin" />
              Loading...
            </>
          ) : (
            <>
              <BookOpen className="h-3 w-3" />
              View Milestones
            </>
          )}
        </button>
      </div>

      {/* Learning Focus - Dynamic based on current milestone */}
      <Card className="mb-3 sm:mb-4">
        <CardContent className="p-3 sm:p-4">
          <h3 className="text-xs font-semibold mb-3 flex items-center gap-2">
            <Zap className="h-4 w-4 text-electric-teal" />
            This Week's Learning Focus
          </h3>
          <div className="bg-gradient-to-r from-neural-blue/8 to-electric-teal/8 border border-electric-teal/30 rounded-lg p-3">
            <div className="flex items-center gap-2 sm:gap-3 mb-2">
              <Target className="h-4 w-4 sm:h-5 sm:w-5 text-logo-teal flex-shrink-0" />
              <div className="min-w-0">
                <h4 className="font-semibold text-xs text-electric-teal">
                  {analytics.focusArea}
                </h4>
                <p className="text-xs text-gray-800 dark:text-gray-200 font-medium">
                  {analytics.insights}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Analytics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 mb-4 sm:mb-6">
        <Card className="bg-gradient-to-br from-neural-blue/5 to-electric-teal/5 border-electric-teal/20">
          <CardContent className="p-2 sm:p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Target className="h-3 w-3 sm:h-4 sm:w-4 text-electric-teal" />
              <div className="text-sm font-bold text-electric-teal">
                {analytics.tasksCompleted}
              </div>
            </div>
            <div className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium">
              Tasks Done
            </div>
            <div className="text-[10px] sm:text-xs text-electric-teal">
              of {analytics.totalTasks}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-cyber-blue/5 to-neural-blue/5 border-cyber-blue/20">
          <CardContent className="p-2 sm:p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Zap className="h-3 w-3 sm:h-4 sm:w-4 text-cyber-blue" />
              <div className="text-sm font-bold text-cyber-blue">
                {analytics.twinAccuracy}%
              </div>
            </div>
            <div className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium">
              Twin Accuracy
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-ai-accent/5 to-electric-teal/5 border-ai-accent/20">
          <CardContent className="p-2 sm:p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-ai-accent" />
              <div className="text-sm font-bold text-ai-accent">
                {analytics.weeklyProgress}%
              </div>
            </div>
            <div className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium">
              Week Progress
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-neural-blue/5 to-ai-accent/5 border-neural-blue/20">
          <CardContent className="p-2 sm:p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-neural-blue" />
              <div className="text-sm font-bold text-neural-blue">
                {analytics.timeSpent}
              </div>
            </div>
            <div className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium">
              This Week
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Overall Progress */}
      <Card className="mb-4 sm:mb-6">
        <CardContent className="p-3 sm:p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-semibold">Overall Journey</h3>
            <Badge variant="secondary" className="text-[10px] sm:text-xs">
              Week {currentWeek} of {totalWeeks}
            </Badge>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3 mb-2">
            <div
              className="bg-gradient-to-r from-electric-teal to-cyber-blue h-2 sm:h-3 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <p className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium">
            {completedWeeks} weeks completed • {totalWeeks - completedWeeks}{" "}
            weeks remaining
          </p>
        </CardContent>
      </Card>

      {/* Current Week Milestone */}
      <Card
        className={`border-2 ${currentMilestone.phase === "autobiography" ? "border-blue-200 bg-blue-50" : "border-green-200 bg-green-50"}`}
      >
        <CardHeader className="p-3 sm:p-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r ${getColorForWeek(currentMilestone.week)} flex items-center justify-center flex-shrink-0`}
            >
              {(() => {
                const IconComponent = getIconForWeek(currentMilestone.week);
                return <IconComponent className="h-6 w-6 sm:h-8 sm:w-8 text-white" />;
              })()}
            </div>
            <div className="min-w-0 flex-1">
              <CardTitle className="text-xs sm:text-sm">
                {currentMilestone.topic}
              </CardTitle>
              <div className="flex flex-wrap items-center gap-1 sm:gap-2 mt-1">
                <Badge variant="outline" className="text-[10px] sm:text-xs">
                  Week {currentMilestone.week}
                </Badge>
                <Badge
                  className={`text-[10px] sm:text-xs ${
                    currentMilestone.phase === "autobiography"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-green-100 text-green-800"
                  }`}
                >
                  {currentMilestone.phase === "autobiography"
                    ? "Autobiography"
                    : "Biography"}
                </Badge>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-3 sm:p-4 pt-0">
          <div>
            <h4 className="font-semibold text-[10px] sm:text-xs mb-1 sm:mb-2">
              📝 Description
            </h4>
            <p className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium leading-relaxed">
              {currentMilestone.description}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Week Progress */}
      <Card className="mt-3 sm:mt-4">
        <CardContent className="p-3 sm:p-4">
          <h3 className="text-xs font-semibold mb-3">This Week's Activity</h3>
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
              (day, index) => {
                const isCompleted = index < 5; // Mock: first 5 days completed
                const isToday = index === 4; // Mock: today is Friday

                return (
                  <div key={day} className="text-center">
                    <div className="text-[9px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium mb-1">
                      {day}
                    </div>
                    <div
                      className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[9px] sm:text-xs font-medium mx-auto ${
                        isCompleted
                          ? "bg-green-100 text-green-700"
                          : isToday
                            ? "bg-blue-100 text-blue-700 border-2 border-blue-300"
                            : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4" />
                      ) : (
                        index + 1
                      )}
                    </div>
                  </div>
                );
              },
            )}
          </div>
          <div className="mt-3 sm:mt-4 text-center">
            <p className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium">
              {analytics.streakDays} day streak • Keep going!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Milestones;
