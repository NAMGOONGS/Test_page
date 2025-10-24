
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Stethoscope, ThermometerSun, PieChart as PieChartIcon, Activity } from "lucide-react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

// Define common diseases and their mock analysis data
const diseases = {
  fever: {
    name: "발열",
    symptoms: [
      { name: "고체온", value: 40, color: "#FF6B6B" },
      { name: "몸살", value: 30, color: "#4ECDC4" },
      { name: "피로", value: 30, color: "#45B7D1" },
    ],
    treatments: [
      { name: "휴식", effectiveness: 90, color: "#FF6B6B" },
      { name: "수분 섭취", effectiveness: 85, color: "#4ECDC4" },
      { name: "약물 치료", effectiveness: 75, color: "#45B7D1" },
      { name: "냉찜질", effectiveness: 65, color: "#96CEB4" },
    ],
    description: "감염이나 질병을 나타내는 체온 상승입니다."
  },
  cold: {
    name: "감기",
    symptoms: [
      { name: "콧물", value: 35, color: "#9b87f5" },
      { name: "인후통", value: 35, color: "#7E69AB" },
      { name: "기침", value: 30, color: "#D6BCFA" },
    ],
    treatments: [
      { name: "휴식", effectiveness: 85, color: "#9b87f5" },
      { name: "수분 섭취", effectiveness: 80, color: "#7E69AB" },
      { name: "비타민 C", effectiveness: 70, color: "#D6BCFA" },
      { name: "증기 흡입", effectiveness: 60, color: "#8E9196" },
    ],
    description: "상부 호흡기를 감염시키는 바이러스 질환입니다."
  },
  headache: {
    name: "편두통",
    symptoms: [
      { name: "두통", value: 45, color: "#FF9F1C" },
      { name: "민감성", value: 30, color: "#E71D36" },
      { name: "메스꺼움", value: 25, color: "#2EC4B6" },
    ],
    treatments: [
      { name: "어두운 방", effectiveness: 80, color: "#FF9F1C" },
      { name: "진통제", effectiveness: 75, color: "#E71D36" },
      { name: "수분 섭취", effectiveness: 70, color: "#2EC4B6" },
      { name: "휴식", effectiveness: 65, color: "#011627" },
    ],
    description: "빛과 소리에 대한 민감성을 동반하는 심한 두통입니다."
  }
};

export default function Symptoms() {
  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedDisease, setSelectedDisease] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<{
    disease?: string;
    treatment?: string;
  } | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms.trim()) {
      toast({
        title: "오류",
        description: "증상을 입력해 주세요",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    setPrediction(null);

    try {
      // Simulate API response with mock data
      const symptomsLower = symptoms.toLowerCase();
      let detectedDisease = "cold"; // default

      if (symptomsLower.includes("fever") || symptomsLower.includes("temperature")) {
        detectedDisease = "fever";
      } else if (symptomsLower.includes("headache") || symptomsLower.includes("migraine")) {
        detectedDisease = "headache";
      }

      setSelectedDisease(detectedDisease);
      setPrediction({
        disease: diseases[detectedDisease].name,
        treatment: `권장 치료법: ${diseases[detectedDisease].treatments
          .map(t => t.name)
          .join(", ")}. ${diseases[detectedDisease].description}`,
      });

      toast({
        title: "분석 완료",
        description: "증상을 분석하고 권장사항을 제공했습니다.",
      });
    } catch (error) {
      console.error("Error analyzing symptoms:", error);
      toast({
        title: "오류",
        description: "증상을 분석할 수 없습니다. 다시 시도해 주세요.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-4 bg-gradient-to-br from-medical-50 to-medical-100">
      <div className="max-w-4xl mx-auto space-y-8 pt-8">
        <Card className="p-8 bg-white/80 backdrop-blur-lg border border-gray-100 rounded-xl shadow-lg animate-fadeIn">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">증상 분석</h1>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-gray-700 font-medium">증상을 설명해 주세요</label>
              <Textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="증상을 자세히 설명해 주세요 (예: 발열, 두통, 기침)..."
                className="min-h-[200px] resize-none"
                required
              />
            </div>
            <Button 
              type="submit" 
              className="w-full bg-medical-500 hover:bg-medical-600 text-white"
              disabled={loading}
            >
              <Stethoscope className="mr-2 h-5 w-5" />
              {loading ? "분석 중..." : "증상 분석"}
            </Button>
          </form>
        </Card>

        {prediction && selectedDisease && (
          <>
            <Card className="p-8 bg-white/80 backdrop-blur-lg border border-gray-100 rounded-xl shadow-lg animate-fadeIn">
              <div className="flex items-center gap-3 mb-4">
                <Activity className="h-6 w-6 text-medical-500" />
                <h2 className="text-2xl font-bold text-gray-900">분석 결과</h2>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-700">가능한 질병</h3>
                  <p className="text-gray-600">{prediction.disease}</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-700">권장 치료법</h3>
                  <p className="text-gray-600">{prediction.treatment}</p>
                </div>
                
                <div className="mt-4 p-4 bg-medical-50 rounded-lg">
                  <p className="text-sm text-medical-600">
                    참고: 이것은 AI 기반 분석이며 전문적인 의료 조언을 대체해서는 안 됩니다. 
                    정확한 진단과 치료를 위해 의료진과 상담하시기 바랍니다.
                  </p>
                </div>
              </div>
            </Card>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-8 bg-white/80 backdrop-blur-lg border border-gray-100 rounded-xl shadow-lg animate-fadeIn">
                <div className="flex items-center gap-3 mb-4">
                  <PieChartIcon className="h-6 w-6 text-medical-500" />
                  <h2 className="text-2xl font-bold text-gray-900">증상 분포</h2>
                </div>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={diseases[selectedDisease].symptoms}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {diseases[selectedDisease].symptoms.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              <Card className="p-8 bg-white/80 backdrop-blur-lg border border-gray-100 rounded-xl shadow-lg animate-fadeIn">
                <div className="flex items-center gap-3 mb-4">
                  <ThermometerSun className="h-6 w-6 text-medical-500" />
                  <h2 className="text-2xl font-bold text-gray-900">치료 효과</h2>
                </div>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={diseases[selectedDisease].treatments}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis label={{ value: '효과 (%)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Bar dataKey="effectiveness">
                        {diseases[selectedDisease].treatments.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>
          </>
        )}

        <Card className="p-8 bg-white/80 backdrop-blur-lg border border-gray-100 rounded-xl shadow-lg animate-fadeIn">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">의료 기록</h2>
          <p className="text-gray-500">이전 의료 기록이 없습니다.</p>
        </Card>
      </div>
    </div>
  );
}
