import { useState } from 'react'
import { StressPath, Question, pathQuestions, reliefRoadmaps } from './data/questions'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './components/ui/card'
import { Button } from './components/ui/button'
import { Progress } from './components/ui/progress'
import { RadioGroup, RadioGroupItem } from './components/ui/radio-group'
import { BrainCircuit, BookOpen, Briefcase, Building } from 'lucide-react'

// Fisher-Yates shuffle to randomize questions
function shuffleArray<T>(array: T[]): T[] {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

export default function App() {
  const [stage, setStage] = useState<'SELECTION' | 'ASSESSMENT' | 'RESULTS'>('SELECTION')
  const [path, setPath] = useState<StressPath | null>(null)
  
  const [questionPool, setQuestionPool] = useState<Question[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)

  const handleStart = (selectedPath: StressPath) => {
    setPath(selectedPath)
    // Create a shuffled copy of the questions for this path to ensure random order
    const shuffledQuestions = shuffleArray(pathQuestions[selectedPath])
    setQuestionPool(shuffledQuestions)
    setCurrentQuestionIndex(0)
    setScore(0)
    setStage('ASSESSMENT')
  }

  const handleAnswer = () => {
    if (selectedOption === null) return
    
    setScore((prev) => prev + selectedOption)
    setSelectedOption(null)

    if (currentQuestionIndex < questionPool.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
    } else {
      setStage('RESULTS')
    }
  }

  const handleRestart = () => {
    setStage('SELECTION')
    setPath(null)
    setQuestionPool([])
    setCurrentQuestionIndex(0)
    setScore(0)
  }

  const renderSelection = () => (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
      <div className="text-center mb-10">
        <BrainCircuit className="w-16 h-16 mx-auto text-primary mb-4" />
        <h1 className="text-4xl font-bold tracking-tight mb-2">Stress Assessment Module</h1>
        <p className="text-lg text-muted-foreground max-w-lg mx-auto">
          Identify your core stressors and receive a tailored Relief Roadmap based on your environment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        <Card className="hover:border-primary/50 transition-colors cursor-pointer group" onClick={() => handleStart('College')}>
          <CardHeader>
            <BookOpen className="w-10 h-10 text-primary mb-3 group-hover:scale-110 transition-transform" />
            <CardTitle>College Path</CardTitle>
            <CardDescription>Academic pressure, exams, and social balancing.</CardDescription>
          </CardHeader>
        </Card>
        <Card className="hover:border-primary/50 transition-colors cursor-pointer group" onClick={() => handleStart('Work Pressure')}>
          <CardHeader>
            <Briefcase className="w-10 h-10 text-primary mb-3 group-hover:scale-110 transition-transform" />
            <CardTitle>Work Pressure</CardTitle>
            <CardDescription>Corporate environments, deadlines, and work-life balance.</CardDescription>
          </CardHeader>
        </Card>
        <Card className="hover:border-primary/50 transition-colors cursor-pointer group" onClick={() => handleStart('Business Pressure')}>
          <CardHeader>
            <Building className="w-10 h-10 text-primary mb-3 group-hover:scale-110 transition-transform" />
            <CardTitle>Business Pressure</CardTitle>
            <CardDescription>Founders, leadership, cash flow, and team management.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  )

  const renderAssessment = () => {
    if (!questionPool.length) return null
    const currentQ = questionPool[currentQuestionIndex]
    const progressPercentage = ((currentQuestionIndex) / questionPool.length) * 100

    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
        <div className="w-full max-w-2xl">
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2 text-sm text-muted-foreground font-medium">
              <span>Question {currentQuestionIndex + 1} of {questionPool.length}</span>
              <span>{Math.round(progressPercentage)}% Completed</span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </div>

          <Card className="shadow-lg border-primary/10">
            <CardHeader>
              <CardTitle className="text-2xl leading-relaxed">{currentQ.text}</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup value={selectedOption?.toString() || ""} onValueChange={(val) => setSelectedOption(Number(val))}>
                {currentQ.options.map((opt, i) => (
                  <div key={i} className="flex items-center space-x-3 mb-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                    <RadioGroupItem value={opt.score.toString()} id={`opt-${i}`} />
                    <label htmlFor={`opt-${i}`} className="flex-1 cursor-pointer text-base font-medium leading-none">
                      {opt.label}
                    </label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button onClick={handleAnswer} disabled={selectedOption === null} className="px-8 shadow-sm">
                Next
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    )
  }

  const renderResults = () => {
    if (!path) return null
    
    // Max score is questionPool.length * 4
    const maxScore = questionPool.length * 4
    const stressPercentage = (score / maxScore) * 100
    
    let stressLevel = "Low"
    let statusColor = "text-green-600"
    if (stressPercentage > 40 && stressPercentage <= 70) {
      stressLevel = "Moderate"
      statusColor = "text-amber-600"
    } else if (stressPercentage > 70) {
      stressLevel = "High"
      statusColor = "text-red-600"
    }

    const roadmaps = reliefRoadmaps[path]

    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-12">
        <div className="w-full max-w-3xl">
          <Card className="mb-8 border-primary/20 shadow-xl overflow-hidden">
            <div className="bg-primary/5 p-8 text-center border-b border-primary/10">
              <h2 className="text-3xl font-bold mb-2">Assessment Complete</h2>
              <p className="text-muted-foreground text-lg">Your identified stress level for <span className="font-semibold text-foreground">{path}</span> is:</p>
              <div className={`text-5xl font-extrabold mt-6 ${statusColor}`}>
                {stressLevel}
              </div>
            </div>
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <BrainCircuit className="w-6 h-6 mr-3 text-primary" />
                Your Relief Roadmap
              </h3>
              <div className="space-y-6">
                {roadmaps.map((map, i) => (
                  <div key={i} className="flex items-start bg-background border rounded-xl p-5 shadow-sm">
                    <div className="bg-primary/10 text-primary font-bold w-8 h-8 rounded-full flex items-center justify-center mr-4 shrink-0">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold mb-1">{map.title}</h4>
                      <p className="text-muted-foreground leading-relaxed">{map.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="bg-muted/30 p-6 flex justify-center">
              <Button variant="outline" size="lg" onClick={handleRestart}>
                Take Another Assessment
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background relative selection:bg-primary/20">
      <div className="absolute top-0 w-full h-96 bg-gradient-to-b from-primary/5 to-transparent -z-10" />
      <main className="container mx-auto">
        {stage === 'SELECTION' && renderSelection()}
        {stage === 'ASSESSMENT' && renderAssessment()}
        {stage === 'RESULTS' && renderResults()}
      </main>
    </div>
  )
}
