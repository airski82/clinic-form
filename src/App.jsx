import React, { useState, useEffect } from 'react';
import { 
  User, 
  Activity, 
  History, 
  Utensils, 
  Target, 
  ShieldCheck, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2,
  Loader2,
  Stethoscope,
  Clock,
  ClipboardList
} from 'lucide-react';

/**
 * 비만클리닉 모바일 문진표 (Obesity Clinic Mobile Questionnaire)
 * - 단일 파일 구성: 모든 로직과 Tailwind CSS 스타일 적용
 * - 모바일에 최적화된 단계별 UI (Step-by-step)
 */
const App = () => {
  const [step, setStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isPending, setIsPending] = useState(false);
  
  // 모든 문진 항목 데이터 상태
  const [formData, setFormData] = useState({
    // 1단계: 인적 사항
    name: '', gender: '', birth: '', phone: '', address: '',
    // 2단계: 신체 정보
    height: '', weight: '', targetWeight: '', maxWeight: '',
    // 3단계: 건강 상태
    conditions: [], medications: '', symptoms: [], allergy: '없음', pregnancy: '해당없음',
    // 4단계: 비만/다이어트 경력
    pastTreatments: '', sideEffects: '', yoyo: '', trigger: '',
    // 5단계: 생활 습관
    mealFreq: '', habits: [], emotionalEating: '', caffeine: '', sleep: '',
    // 6단계: 목표 및 동의
    goal: '', privacyConsent: false, marketingConsent: false
  });

  const steps = [
    { title: '인적 사항', icon: User, desc: '기본 정보를 입력해주세요.' },
    { title: '신체 정보', icon: Activity, desc: '체격 지수를 입력해주세요.' },
    { title: '건강 상태', icon: ShieldCheck, desc: '기저 질환을 확인합니다.' },
    { title: '관리 경험', icon: History, desc: '과거 다이어트 이력입니다.' },
    { title: '생활 습관', icon: Utensils, desc: '평소 습관을 확인합니다.' },
    { title: '목표/동의', icon: Target, desc: '마지막 단계입니다.' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field, item) => {
    setFormData(prev => {
      const current = prev[field] || [];
      const updated = current.includes(item) 
        ? current.filter(i => i !== item) 
        : [...current, item];
      return { ...prev, [field]: updated };
    });
  };

  const nextStep = () => {
    if (step < steps.length - 1) setStep(step + 1);
    window.scrollTo(0, 0);
  };

  const prevStep = () => {
    if (step > 0) setStep(step - 1);
    window.scrollTo(0, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.privacyConsent || !formData.marketingConsent) {
      alert('필수 동의 항목에 체크해 주세요.');
      return;
    }
    
    setIsPending(true);
    
    // 구글 앱 스크립트 배포 URL (원장님의 URL로 교체 필요)
    const API_URL = 'https://script.google.com/macros/s/AKfycbwOvKxJGtjZnO3jKtWYvuW3gwNV5KTcbkUqYFsutipGWKmMrIzDrQAObkRB4is2pqMfuA/exec'; 

    try {
      // mode: 'no-cors'는 구글 앱 스크립트 연동 시 필수 설정입니다.
      await fetch(API_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      setIsSubmitted(true);
    } catch (error) {
      console.error('전송 실패:', error);
      alert('전송 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsPending(false);
    }
  };

  // 제출 완료 화면
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#F0F2F5] flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-indigo-100 max-w-sm w-full animate-in zoom-in duration-300">
          <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-indigo-500" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">제출 완료!</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">성실하게 답변해 주셔서 감사합니다.<br/>진료실에서 상세히 안내해 드리겠습니다.</p>
          <button 
            onClick={() => window.location.reload()}
            className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-700 active:scale-95"
          >
            처음으로 돌아가기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-32 font-sans text-slate-900 overflow-x-hidden">
      {/* 상단 프로그레스 바 & 헤더 */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-100 px-6 py-5">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-indigo-200">
                DR
              </div>
              <h1 className="text-base font-bold tracking-tight text-slate-800">모바일 문진표</h1>
            </div>
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full ring-1 ring-indigo-100">
              STEP {step + 1} / {steps.length}
            </span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-600 transition-all duration-500 ease-out" 
              style={{ width: `${((step + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <main className="px-6 py-8 max-w-md mx-auto">
        {/* 단계 제목 섹션 */}
        <div className="flex items-center gap-4 mb-8">
          <div className="p-4 bg-white rounded-[1.25rem] text-indigo-600 shadow-xl shadow-slate-100 ring-1 ring-slate-100">
            {React.createElement(steps[step].icon, { size: 28, strokeWidth: 2.5 })}
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{steps[step].desc}</p>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">{steps[step].title}</h2>
          </div>
        </div>

        {/* 입력 폼 영역 */}
        <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-500">
          
          {/* STEP 1: 인적 사항 */}
          {step === 0 && (
            <div className="space-y-5">
              <InputCard label="이름" name="name" placeholder="실명을 입력해 주세요" value={formData.name} onChange={(v) => handleInputChange('name', v)} />
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-500 ml-1">성별</label>
                <div className="grid grid-cols-2 gap-4">
                  {['남성', '여성'].map(g => (
                    <SelectionCard key={g} active={formData.gender === g} onClick={() => handleInputChange('gender', g)} label={g} />
                  ))}
                </div>
              </div>
              <InputCard label="생년월일" name="birth" type="date" value={formData.birth} onChange={(v) => handleInputChange('birth', v)} />
              <InputCard label="휴대폰 번호" name="phone" type="tel" placeholder="010-0000-0000" value={formData.phone} onChange={(v) => handleInputChange('phone', v)} />
            </div>
          )}

          {/* STEP 2: 신체 정보 */}
          {step === 1 && (
            <div className="space-y-5">
              <InputCard label="현재 신장 (cm)" name="height" type="number" placeholder="000" value={formData.height} onChange={(v) => handleInputChange('height', v)} />
              <InputCard label="현재 체중 (kg)" name="weight" type="number" placeholder="00.0" value={formData.weight} onChange={(v) => handleInputChange('weight', v)} />
              <InputCard label="희망 목표 체중 (kg)" name="target" type="number" placeholder="00.0" value={formData.targetWeight} onChange={(v) => handleInputChange('targetWeight', v)} />
              <InputCard label="과거 최고 체중 (kg)" name="max" type="number" placeholder="00.0" value={formData.maxWeight} onChange={(v) => handleInputChange('maxWeight', v)} />
            </div>
          )}

          {/* STEP 3: 건강 상태 */}
          {step === 2 && (
            <div className="space-y-5">
              <MultiSelect label="보유 질환 (중복 선택)" items={['당뇨', '고혈압', '고지혈증', '지방간', '갑상선 질환', '우울증', '다낭성난소']} selected={formData.conditions} onToggle={(item) => toggleArrayItem('conditions', item)} />
              <TextArea label="복용 중인 약 또는 영양제" name="meds" placeholder="현재 드시는 모든 약을 적어주세요 (예: 혈압약, 비타민 등)" value={formData.medications} onChange={(v) => handleInputChange('medications', v)} />
              <MultiSelect label="최근 겪고 있는 불편 증상" items={['가슴 두근거림', '어지러움', '호흡곤란', '손떨림', '불면증', '두통']} selected={formData.symptoms} onToggle={(item) => toggleArrayItem('symptoms', item)} />
              {formData.gender === '여성' && (
                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-500 ml-1">임신 및 수유 여부</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['해당없음', '임신중', '수유중', '임신계획중'].map(p => (
                      <SelectionCard key={p} active={formData.pregnancy === p} onClick={() => handleInputChange('pregnancy', p)} label={p} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 4: 관리 경험 */}
          {step === 3 && (
            <div className="space-y-5">
              <TextArea label="과거 비만 치료 경험" name="past" placeholder="삭센다, 다이어트 한약, 양약, 지방흡입 등" value={formData.pastTreatments} onChange={(v) => handleInputChange('pastTreatments', v)} />
              <InputCard label="다이어트 시 부작용 경험" name="side" placeholder="예: 불면증, 가슴 두근거림, 손떨림 등" value={formData.sideEffects} onChange={(v) => handleInputChange('sideEffects', v)} />
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-500 ml-1">과거 요요 현상 횟수</label>
                <div className="grid grid-cols-2 gap-3">
                  {['없음', '1~2회', '3회 이상', '항상 반복'].map(y => (
                    <SelectionCard key={y} active={formData.yoyo === y} onClick={() => handleInputChange('yoyo', y)} label={y} />
                  ))}
                </div>
              </div>
              <InputCard label="체중 증가의 주요 계기" name="trigger" placeholder="예: 입사 후, 출산 후, 금연 등" value={formData.trigger} onChange={(v) => handleInputChange('trigger', v)} />
            </div>
          )}

          {/* STEP 5: 생활 습관 */}
          {step === 4 && (
            <div className="space-y-5">
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-500 ml-1">하루 평균 식사 횟수</label>
                <div className="grid grid-cols-2 gap-3">
                  {['1회', '2회', '3회', '불규칙'].map(m => (
                    <SelectionCard key={m} active={formData.mealFreq === m} onClick={() => handleInputChange('mealFreq', m)} label={m} />
                  ))}
                </div>
              </div>
              <MultiSelect label="식습관 고민 (중복)" items={['과식', '야식', '빨리 먹기', '단음식 선호', '잦은 음주', '폭식']} selected={formData.habits} onToggle={(item) => toggleArrayItem('habits', item)} />
              <InputCard label="카페인 섭취량 (하루 기준)" name="caffeine" placeholder="예: 커피 2잔" value={formData.caffeine} onChange={(v) => handleInputChange('caffeine', v)} />
              <InputCard label="하루 평균 수면 시간" name="sleep" placeholder="예: 6시간" value={formData.sleep} onChange={(v) => handleInputChange('sleep', v)} />
            </div>
          )}

          {step === 5 && (
            <div className="space-y-8">
              <div className="space-y-4">
                <label className="text-sm font-bold text-slate-500 ml-1">가장 개선하고 싶은 점</label>
                <div className="space-y-3">
                  {['외형적인 변화', '건강 지표 개선', '체력 및 활력 증진'].map(g => (
                    <SelectionCard key={g} active={formData.goal === g} onClick={() => handleInputChange('goal', g)} label={g} />
                  ))}
                </div>
              </div>
              <div className="pt-6 border-t border-slate-100 space-y-4">
                <ConsentBox label="[필수] 개인정보 수집 및 활용 동의" checked={formData.privacyConsent} onChange={(v) => handleInputChange('privacyConsent', v)} />
                <ConsentBox label="[필수] 제3자 제공 및 마케팅 활용 동의" checked={formData.marketingConsent} onChange={(v) => handleInputChange('marketingConsent', v)} />
              </div>
            </div>
          )}
        </form>
      </main>

      {/* 하단 플로팅 네비게이션 */}
      <footer className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white to-white/0">
        <div className="max-w-md mx-auto flex gap-3">
          {step > 0 && (
            <button 
              type="button"
              onClick={prevStep} 
              disabled={isPending} 
              className="flex-1 py-4 bg-white border border-slate-200 text-slate-500 rounded-[1.25rem] font-bold shadow-sm active:scale-95 transition-all flex items-center justify-center gap-1"
            >
              <ChevronLeft size={20} /> 이전
            </button>
          )}
          {step < steps.length - 1 ? (
            <button 
              type="button"
              onClick={nextStep} 
              className="flex-[2] py-4 bg-indigo-600 text-white rounded-[1.25rem] font-bold shadow-xl shadow-indigo-200 active:scale-95 transition-all flex items-center justify-center gap-1"
            >
              다음 단계 <ChevronRight size={20} />
            </button>
          ) : (
            <button 
              type="submit"
              onClick={handleSubmit} 
              disabled={isPending} 
              className="flex-[2] py-4 bg-indigo-600 text-white rounded-[1.25rem] font-bold shadow-xl shadow-indigo-200 active:scale-95 transition-all flex items-center justify-center gap-2 disabled:bg-slate-300 disabled:shadow-none"
            >
              {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : '문진표 제출하기'}
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};

// UI 컴포넌트 라이브러리
const InputCard = ({ label, type = 'text', placeholder, value, onChange }) => (
  <div className="space-y-2 text-left">
    <label className="text-sm font-bold text-slate-500 ml-1">{label}</label>
    <input 
      type={type} 
      placeholder={placeholder} 
      value={value} 
      onChange={(e) => onChange(e.target.value)} 
      className="w-full p-4.5 bg-white border border-slate-200 rounded-[1.25rem] focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50 focus:outline-none transition-all placeholder:text-slate-300 text-slate-700 shadow-sm" 
    />
  </div>
);

const TextArea = ({ label, placeholder, value, onChange }) => (
  <div className="space-y-2 text-left">
    <label className="text-sm font-bold text-slate-500 ml-1">{label}</label>
    <textarea 
      rows="3" 
      placeholder={placeholder} 
      value={value} 
      onChange={(e) => onChange(e.target.value)} 
      className="w-full p-4.5 bg-white border border-slate-200 rounded-[1.25rem] focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50 focus:outline-none transition-all resize-none placeholder:text-slate-300 text-slate-700 shadow-sm" 
    />
  </div>
);

const SelectionCard = ({ active, onClick, label }) => (
  <button 
    type="button"
    onClick={onClick} 
    className={`w-full p-4.5 rounded-[1.25rem] border-2 font-bold transition-all text-left flex justify-between items-center shadow-sm ${active ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-white bg-white text-slate-400 hover:border-slate-100'}`}
  >
    {label}
    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${active ? 'bg-indigo-500 border-indigo-500 text-white' : 'border-slate-200 bg-white'}`}>
      {active && <CheckCircle2 size={14} strokeWidth={3} />}
    </div>
  </button>
);

const MultiSelect = ({ label, items, selected, onToggle }) => (
  <div className="space-y-3 text-left">
    <label className="text-sm font-bold text-slate-500 ml-1">{label}</label>
    <div className="flex flex-wrap gap-2.5">
      {items.map(item => {
        const isActive = selected.includes(item);
        return (
          <button 
            type="button" 
            key={item} 
            onClick={() => onToggle(item)} 
            className={`px-5 py-3 rounded-2xl border-2 font-bold transition-all text-sm shadow-sm ${isActive ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-white bg-white text-slate-400 hover:border-slate-100'}`}
          >
            {item}
          </button>
        );
      })}
    </div>
  </div>
);

const ConsentBox = ({ label, checked, onChange }) => (
  <div 
    onClick={() => onChange(!checked)} 
    className={`p-5 rounded-[1.5rem] border-2 transition-all cursor-pointer shadow-sm ${checked ? 'border-indigo-200 bg-indigo-50/50' : 'border-white bg-white hover:border-slate-100'}`}
  >
    <div className="flex items-center gap-4">
      <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${checked ? 'bg-indigo-500 border-indigo-500 text-white' : 'border-slate-200 bg-white'}`}>
        <CheckCircle2 size={16} strokeWidth={3} />
      </div>
      <p className={`text-[0.95rem] font-bold ${checked ? 'text-indigo-900' : 'text-slate-500'}`}>{label}</p>
    </div>
  </div>
);

export default App;