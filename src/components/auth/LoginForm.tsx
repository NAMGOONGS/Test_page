
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { LogIn, Brain, Shield, ActivitySquare } from "lucide-react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (email && password) {
      toast({
        title: "로그인 성공",
        description: "다시 오신 것을 환영합니다!",
      });
      navigate("/symptoms");
    } else {
      toast({
        title: "오류",
        description: "모든 필드를 입력해 주세요",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col lg:flex-row">
      {/* Left side - Features */}
      <div className="w-full lg:w-1/2 bg-gradient-to-br from-medical-50 to-medical-100 p-8 lg:p-16 flex flex-col justify-center relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158"
            alt="Medical Technology"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="max-w-xl mx-auto relative z-10">
          <h1 className="text-4xl font-bold text-medical-700 mb-4">AI 기반 헬스케어</h1>
          <p className="text-medical-600 mb-12">
            블록체인 기술로 구동되는 고급 질병 예측 및 치료 권장 시스템
          </p>

          <div className="space-y-8">
            <div className="flex items-start space-x-4 bg-white/80 p-4 rounded-lg backdrop-blur-sm">
              <div className="p-2 bg-medical-100 rounded-lg">
                <Brain className="h-6 w-6 text-medical-500" />
              </div>
              <div>
                <h3 className="font-semibold text-medical-700 mb-1">AI 진단</h3>
                <p className="text-medical-600">고급 증상 분석 및 질병 예측</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 bg-white/80 p-4 rounded-lg backdrop-blur-sm">
              <div className="p-2 bg-medical-100 rounded-lg">
                <Shield className="h-6 w-6 text-medical-500" />
              </div>
              <div>
                <h3 className="font-semibold text-medical-700 mb-1">보안 블록체인</h3>
                <p className="text-medical-600">의료 데이터가 암호화되어 안전하게 보호됩니다</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 bg-white/80 p-4 rounded-lg backdrop-blur-sm">
              <div className="p-2 bg-medical-100 rounded-lg">
                <ActivitySquare className="h-6 w-6 text-medical-500" />
              </div>
              <div>
                <h3 className="font-semibold text-medical-700 mb-1">치료 추적</h3>
                <p className="text-medical-600">진행 상황 및 의료 기록을 모니터링하세요</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="w-full lg:w-1/2 p-8 lg:p-16 flex items-center justify-center bg-white relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7"
            alt="Technology Background"
            className="w-full h-full object-cover opacity-5"
          />
        </div>
        <Card className="w-full max-w-md p-8 space-y-6 relative z-10 bg-white/90 backdrop-blur-sm">
          <div className="space-y-2 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">다시 오신 것을 환영합니다</h2>
            <p className="text-gray-500">계정에 접근하려면 자격 증명을 입력하세요</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-gray-700">
                이메일
              </label>
              <Input
                id="email"
                type="email"
                placeholder="이메일을 입력하세요"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-gray-700">
                비밀번호
              </label>
              <Input
                id="password"
                type="password"
                placeholder="비밀번호를 입력하세요"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="w-full bg-medical-500 hover:bg-medical-600 text-white">
              <LogIn className="mr-2 h-4 w-4" /> 로그인
            </Button>
          </form>

          <div className="text-center">
            <button
              onClick={() => navigate("/signup")}
              className="text-medical-600 hover:text-medical-700 text-sm transition-colors"
            >
              계정이 없으신가요? 회원가입
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
