import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { BookOpen, Zap, Lock, Brain, AlertTriangle, FlaskConical, TreePine, Play, Microscope, Dna, LogOut, User } from 'lucide-react';

// Import extracted data and utilities
import { centralBiology, biologyUnits, unitNodes } from './knowledge-map/data';
import { generateSubConcepts, generateConnectionLines, createCurvedPath } from './knowledge-map/utils';
import { ProgressRing } from './knowledge-map/ProgressRing';

interface KnowledgeMapProps {
  currentUser?: {
    name: string;
    email: string;
    avatar?: string;
  };
  onSignOut?: () => void;
}

export default function KnowledgeMap({ currentUser, onSignOut }: KnowledgeMapProps) {
  const navigate = useNavigate();
  const [selectedConcept, setSelectedConcept] = useState(null);
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const svgRef = useRef();

  // Generate sub-concepts and connection lines
  const subConcepts = generateSubConcepts();
  const connectionLines = generateConnectionLines(subConcepts);
  const allNodes = [centralBiology, ...unitNodes, ...subConcepts];

  const handleConceptClick = (concept) => {
    if (concept.type === 'central') {
      setSelectedConcept(concept);
    } else if (concept.type === 'unit') {
      setSelectedUnit(selectedUnit === concept.id ? null : concept.id);
      setSelectedConcept(concept);
    } else if (concept.practiceAvailable && concept.status !== 'unknown') {
      navigate(`/practice/${concept.id}`);
    } else {
      setSelectedConcept(concept);
    }
  };

  const handleStartPractice = (conceptId) => {
    navigate(`/practice/${conceptId}`);
  };

  const conceptsAtRisk = subConcepts.filter(c => c.forgettingRisk > 0.4);
  const availablePracticeConcepts = subConcepts.filter(c => c.practiceAvailable);

  return (
    <div className="h-screen flex bg-background neural-background overflow-hidden">
      {/* Main Brain Map */}
      <div className="flex-1 relative">
        {/* Curriculum Overview */}
        <div className="absolute top-4 left-4 z-10">
          <Card className="w-80 glass-effect">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Biology Curriculum Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-2 text-xs">
                <Microscope className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                <span className="text-foreground font-medium">Unit 1: Cells</span>
                <span className="text-muted-foreground">(3-4 weeks)</span>
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <Dna className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                <span className="text-foreground font-medium">Unit 2: Genetics</span>
                <span className="text-muted-foreground">(2-3 weeks)</span>
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <TreePine className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                <span className="text-foreground font-medium">Unit 3: Structures</span>
                <span className="text-muted-foreground">(3-4 weeks)</span>
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <FlaskConical className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                <span className="text-foreground font-medium">Unit 4: Biochemistry</span>
                <span className="text-muted-foreground">(2-3 weeks)</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Practice Available Notice */}
        {availablePracticeConcepts.length > 0 && (
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10">
            <Card className="border-blue-500/50 glass-effect">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Play className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span className="text-sm font-medium">Practice Available</span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">
                  {availablePracticeConcepts.length} concept{availablePracticeConcepts.length > 1 ? 's' : ''} ready for practice
                </p>
                <div className="flex flex-wrap gap-1">
                  {availablePracticeConcepts.map(concept => (
                    <Button
                      key={concept.id}
                      size="sm"
                      variant="outline"
                      className="text-xs h-6 px-2"
                      onClick={() => handleStartPractice(concept.id)}
                    >
                      {concept.title}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* User Info and Actions */}
        <div className="absolute top-4 right-4 z-10 flex items-center space-x-3">
          <Button 
            onClick={() => navigate('/practice')}
            className="bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600 animate-glow"
          >
            <Brain className="w-4 h-4 mr-2" />
            Practice Hub
          </Button>

          {/* User Info and Sign Out */}
          {currentUser && (
            <div className="flex items-center space-x-3">
              <div className="hidden sm:flex items-center space-x-3 px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50">
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-950/30 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                    {currentUser.name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2)}
                  </span>
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium">{currentUser.name}</p>
                  <p className="text-xs text-muted-foreground">{currentUser.email}</p>
                </div>
              </div>

              {onSignOut && (
                <Button
                  onClick={onSignOut}
                  variant="outline"
                  size="sm"
                  className="bg-white/80 dark:bg-gray-800/80 hover:bg-red-50 dark:hover:bg-red-950/20 hover:border-red-300 dark:hover:border-red-700 hover:text-red-600 dark:hover:text-red-400 backdrop-blur-sm"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Sign Out</span>
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 z-10">
          <Card className="w-48 glass-effect">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Progress Levels</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center space-x-2 text-xs">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-muted-foreground">Progress Ring</span>
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <Play className="w-3 h-3 text-blue-500" />
                <span className="text-muted-foreground">Practice Available</span>
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <div className="w-3 h-3 rounded-full bg-primary"></div>
                <span className="text-muted-foreground">Mastered (80%+)</span>
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <div className="w-3 h-3 rounded-full bg-secondary"></div>
                <span className="text-muted-foreground">Learning (40-80%)</span>
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <div className="w-3 h-3 rounded-full bg-muted"></div>
                <span className="text-muted-foreground">Not Started</span>
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <div className="w-3 h-3 rounded-full bg-destructive"></div>
                <span className="text-muted-foreground">At Risk</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Forgetting Risk Alert */}
        {conceptsAtRisk.length > 0 && (
          <div className="absolute bottom-4 right-4 z-10">
            <Card className="border-destructive glass-effect">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-destructive" />
                  <span className="text-sm font-medium">Review Needed</span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">
                  {conceptsAtRisk.length} concept{conceptsAtRisk.length > 1 ? 's' : ''} require review
                </p>
                <Button size="sm" variant="destructive">
                  Review Now
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        <svg
          ref={svgRef}
          className="w-full h-full"
          viewBox="0 0 900 700"
        >
          {/* Enhanced connection lines with curves and gradients */}
          <defs>
            <linearGradient id="primaryGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{stopColor: 'rgba(59, 130, 246, 0.6)', stopOpacity: 1}} />
              <stop offset="50%" style={{stopColor: 'rgba(59, 130, 246, 0.8)', stopOpacity: 1}} />
              <stop offset="100%" style={{stopColor: 'rgba(59, 130, 246, 0.6)', stopOpacity: 1}} />
            </linearGradient>
            <linearGradient id="secondaryGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{stopColor: 'rgba(59, 130, 246, 0.2)', stopOpacity: 1}} />
              <stop offset="50%" style={{stopColor: 'rgba(59, 130, 246, 0.4)', stopOpacity: 1}} />
              <stop offset="100%" style={{stopColor: 'rgba(59, 130, 246, 0.2)', stopOpacity: 1}} />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge> 
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          <g className="connection-lines">
            {connectionLines.map((connection, index) => {
              const { from, to, type, curved } = connection;
              const isHighlighted = hoveredNode === from.id || hoveredNode === to.id || 
                                   selectedUnit === from.unit || selectedUnit === to.unit;
              
              if (curved) {
                const path = createCurvedPath(from, to, 0.2);
                return (
                  <path
                    key={index}
                    d={path}
                    stroke={type === 'primary' ? 'url(#primaryGradient)' : 'url(#secondaryGradient)'}
                    strokeWidth={type === 'primary' ? 3 : 2}
                    fill="none"
                    opacity={isHighlighted ? 0.9 : 0.4}
                    className="transition-all duration-300"
                    filter={isHighlighted ? "url(#glow)" : "none"}
                  />
                );
              } else {
                return (
                  <line
                    key={index}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke="url(#primaryGradient)"
                    strokeWidth={4}
                    opacity={isHighlighted ? 0.9 : 0.5}
                    className="transition-all duration-300"
                    filter={isHighlighted ? "url(#glow)" : "none"}
                  />
                );
              }
            })}
          </g>

          {/* Central Biology Node */}
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <g
                  onClick={() => handleConceptClick(centralBiology)}
                  onMouseEnter={() => setHoveredNode(centralBiology.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                  className="cursor-pointer transition-transform hover:scale-105"
                  style={{ transformOrigin: `${centralBiology.x}px ${centralBiology.y}px` }}
                >
                  {/* Glowing background circle */}
                  <circle
                    cx={centralBiology.x}
                    cy={centralBiology.y}
                    r={centralBiology.size + 12}
                    fill="rgba(59, 130, 246, 0.1)"
                    stroke="rgba(59, 130, 246, 0.3)"
                    strokeWidth="2"
                    className="animate-pulse"
                  />
                  
                  {/* Background progress ring */}
                  <circle
                    cx={centralBiology.x}
                    cy={centralBiology.y}
                    r={centralBiology.size + 8}
                    fill="none"
                    stroke="rgba(148, 163, 184, 0.3)"
                    strokeWidth="4"
                    opacity="0.3"
                  />
                  
                  {/* Animated progress ring */}
                  <foreignObject 
                    x={centralBiology.x - centralBiology.size - 8} 
                    y={centralBiology.y - centralBiology.size - 8} 
                    width={(centralBiology.size + 8) * 2} 
                    height={(centralBiology.size + 8) * 2}
                  >
                    <div className="w-full h-full">
                      <svg width="100%" height="100%" className="transform -rotate-90">
                        <ProgressRing 
                          progress={centralBiology.masteryLevel * 100} 
                          size={(centralBiology.size + 8) * 2}
                          strokeWidth={4}
                          isAnimated={hoveredNode === centralBiology.id}
                        />
                      </svg>
                    </div>
                  </foreignObject>
                  
                  {/* Main node */}
                  <circle
                    cx={centralBiology.x}
                    cy={centralBiology.y}
                    r={centralBiology.size}
                    fill="white"
                    stroke="#030213"
                    strokeWidth="2"
                    className={`${hoveredNode === centralBiology.id ? 'drop-shadow-lg filter' : 'drop-shadow-sm'}`}
                    filter={hoveredNode === centralBiology.id ? "url(#glow)" : "none"}
                  />
                  
                  <foreignObject x={centralBiology.x - 20} y={centralBiology.y - 20} width="40" height="40">
                    <div className="flex items-center justify-center w-full h-full">
                      <Brain className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                    </div>
                  </foreignObject>
                  
                  <text
                    x={centralBiology.x}
                    y={centralBiology.y + centralBiology.size + 25}
                    textAnchor="middle"
                    className="text-sm font-medium fill-foreground"
                  >
                    {centralBiology.title}
                  </text>
                  
                  <text
                    x={centralBiology.x}
                    y={centralBiology.y + centralBiology.size + 40}
                    textAnchor="middle"
                    className="text-xs fill-muted-foreground"
                  >
                    {Math.round(centralBiology.masteryLevel * 100)}% Complete
                  </text>
                </g>
              </TooltipTrigger>
              <TooltipContent className="bg-foreground text-background border-foreground">
                <div className="max-w-xs">
                  <p className="font-medium text-background">{centralBiology.title}</p>
                  <p className="text-sm text-background/80 mt-1">{centralBiology.description}</p>
                  <div className="flex justify-between mt-2 text-xs text-background/70">
                    <span>Overall Progress: {Math.round(centralBiology.masteryLevel * 100)}%</span>
                  </div>
                </div>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          {/* Unit Nodes */}
          <TooltipProvider>
            {unitNodes.map((unit) => {
              const isHighlighted = selectedUnit === unit.id || hoveredNode === unit.id;
              const IconComponent = unit.icon;
              
              return (
                <Tooltip key={unit.id}>
                  <TooltipTrigger asChild>
                    <g
                      onClick={() => handleConceptClick(unit)}
                      onMouseEnter={() => setHoveredNode(unit.id)}
                      onMouseLeave={() => setHoveredNode(null)}
                      className="cursor-pointer transition-transform hover:scale-110"
                      style={{ transformOrigin: `${unit.x}px ${unit.y}px` }}
                    >
                      {/* Glowing background */}
                      {isHighlighted && (
                        <circle
                          cx={unit.x}
                          cy={unit.y}
                          r={unit.size + 15}
                          fill="rgba(59, 130, 246, 0.1)"
                          stroke="rgba(59, 130, 246, 0.4)"
                          strokeWidth="2"
                          className="animate-pulse"
                        />
                      )}
                      
                      {/* Background progress ring */}
                      <circle
                        cx={unit.x}
                        cy={unit.y}
                        r={unit.size + 6}
                        fill="none"
                        stroke="rgba(148, 163, 184, 0.3)"
                        strokeWidth="3"
                        opacity="0.3"
                      />
                      
                      {/* Animated progress ring */}
                      <foreignObject 
                        x={unit.x - unit.size - 6} 
                        y={unit.y - unit.size - 6} 
                        width={(unit.size + 6) * 2} 
                        height={(unit.size + 6) * 2}
                      >
                        <div className="w-full h-full">
                          <svg width="100%" height="100%" className="transform -rotate-90">
                            <ProgressRing 
                              progress={unit.masteryLevel * 100} 
                              size={(unit.size + 6) * 2}
                              strokeWidth={3}
                              isAnimated={isHighlighted}
                            />
                          </svg>
                        </div>
                      </foreignObject>
                      
                      {/* Main node */}
                      <circle
                        cx={unit.x}
                        cy={unit.y}
                        r={unit.size}
                        fill="white"
                        stroke="#030213"
                        strokeWidth="1.5"
                        className={`${isHighlighted ? 'drop-shadow-md filter' : 'drop-shadow-sm'}`}
                        filter={isHighlighted ? "url(#glow)" : "none"}
                      />
                      
                      <foreignObject x={unit.x - 15} y={unit.y - 15} width="30" height="30">
                        <div className="flex items-center justify-center w-full h-full">
                          <IconComponent className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                      </foreignObject>
                      
                      <text
                        x={unit.x}
                        y={unit.y + unit.size + 18}
                        textAnchor="middle"
                        className="text-xs font-medium fill-foreground"
                      >
                        {unit.title}
                      </text>
                      
                      <text
                        x={unit.x}
                        y={unit.y + unit.size + 32}
                        textAnchor="middle"
                        className="text-xs fill-muted-foreground"
                      >
                        {unit.subtitle} • {Math.round(unit.masteryLevel * 100)}%
                      </text>
                      
                      {/* Forgetting risk indicator */}
                      {unit.forgettingRisk > 0.4 && (
                        <g>
                          <circle
                            cx={unit.x + unit.size - 10}
                            cy={unit.y - unit.size + 10}
                            r="6"
                            fill="#dc2626"
                            stroke="white"
                            strokeWidth="2"
                          />
                          <foreignObject x={unit.x + unit.size - 16} y={unit.y - unit.size + 4} width="12" height="12">
                            <div className="flex items-center justify-center w-full h-full">
                              <AlertTriangle className="w-3 h-3 text-white" />
                            </div>
                          </foreignObject>
                        </g>
                      )}
                    </g>
                  </TooltipTrigger>
                  <TooltipContent className="bg-foreground text-background border-foreground">
                    <div className="max-w-xs">
                      <p className="font-medium text-background">{unit.subtitle}: {unit.title}</p>
                      <p className="text-sm text-background/80 mt-1">{unit.description}</p>
                      <div className="flex justify-between mt-2 text-xs text-background/70">
                        <span>Progress: {Math.round(unit.masteryLevel * 100)}%</span>
                      </div>
                    </div>
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </TooltipProvider>

          {/* Sub-concept Nodes arranged in circles */}
          <TooltipProvider>
            {subConcepts.map((concept) => {
              const isHighlighted = selectedUnit === concept.unit || hoveredNode === concept.id;
              
              return (
                <Tooltip key={concept.id}>
                  <TooltipTrigger asChild>
                    <g
                      onClick={() => handleConceptClick(concept)}
                      onMouseEnter={() => setHoveredNode(concept.id)}
                      onMouseLeave={() => setHoveredNode(null)}
                      className={`cursor-pointer transition-transform ${
                        concept.practiceAvailable ? 'hover:scale-125' : 
                        concept.status === 'unknown' ? 'cursor-not-allowed' : 'hover:scale-110'
                      }`}
                      style={{ transformOrigin: `${concept.x}px ${concept.y}px` }}
                      opacity={isHighlighted ? 1 : 0.8}
                    >
                      {/* Glowing background for practice available */}
                      {concept.practiceAvailable && (
                        <circle
                          cx={concept.x}
                          cy={concept.y}
                          r={concept.size + 8}
                          fill="rgba(59, 130, 246, 0.2)"
                          stroke="rgba(59, 130, 246, 0.6)"
                          strokeWidth="2"
                          className="animate-pulse"
                        />
                      )}
                      
                      {/* Background progress ring */}
                      <circle
                        cx={concept.x}
                        cy={concept.y}
                        r={concept.size + 4}
                        fill="none"
                        stroke="rgba(148, 163, 184, 0.3)"
                        strokeWidth="2"
                        opacity="0.3"
                      />
                      
                      {/* Animated progress ring */}
                      <foreignObject 
                        x={concept.x - concept.size - 4} 
                        y={concept.y - concept.size - 4} 
                        width={(concept.size + 4) * 2} 
                        height={(concept.size + 4) * 2}
                      >
                        <div className="w-full h-full">
                          <svg width="100%" height="100%" className="transform -rotate-90">
                            <ProgressRing 
                              progress={concept.masteryLevel * 100} 
                              size={(concept.size + 4) * 2}
                              strokeWidth={2}
                              isAnimated={isHighlighted}
                            />
                          </svg>
                        </div>
                      </foreignObject>
                      
                      {/* Main node */}
                      <circle
                        cx={concept.x}
                        cy={concept.y}
                        r={concept.size}
                        fill="white"
                        stroke="#030213"
                        strokeWidth="1"
                        className={`${isHighlighted ? 'drop-shadow-md filter' : 'drop-shadow-sm'}`}
                        filter={concept.practiceAvailable ? "url(#glow)" : "none"}
                      />
                      
                      {/* Icon based on status and practice availability */}
                      <foreignObject x={concept.x - 8} y={concept.y - 8} width="16" height="16">
                        <div className="flex items-center justify-center w-full h-full">
                          {concept.practiceAvailable ? (
                            <Play className="w-4 h-4 text-blue-600 dark:text-blue-400 animate-pulse" />
                          ) : concept.masteryLevel >= 0.8 ? (
                            <Zap className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                          ) : concept.masteryLevel >= 0.4 ? (
                            <BookOpen className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                          ) : (
                            <Lock className="w-3 h-3 text-gray-400 dark:text-gray-500" />
                          )}
                        </div>
                      </foreignObject>
                      
                      <text
                        x={concept.x}
                        y={concept.y + concept.size + 20}
                        textAnchor="middle"
                        className="text-xs font-medium fill-foreground"
                        fontSize="10"
                      >
                        {concept.title}
                      </text>
                      
                      <text
                        x={concept.x}
                        y={concept.y + concept.size + 35}
                        textAnchor="middle"
                        className={`text-xs ${concept.practiceAvailable ? 'fill-blue-600 dark:fill-blue-400 font-medium' : 'fill-muted-foreground'}`}
                        fontSize="8"
                      >
                        {concept.practiceAvailable ? 'Practice!' : `${Math.round(concept.masteryLevel * 100)}%`}
                      </text>
                      
                      {/* Forgetting risk warning */}
                      {concept.forgettingRisk > 0.4 && (
                        <g>
                          <circle
                            cx={concept.x + concept.size - 5}
                            cy={concept.y - concept.size + 5}
                            r="4"
                            fill="#dc2626"
                            stroke="white"
                            strokeWidth="1"
                          />
                          <text
                            x={concept.x + concept.size - 5}
                            y={concept.y - concept.size + 8}
                            textAnchor="middle"
                            className="text-xs fill-white font-bold"
                            fontSize="6"
                          >
                            !
                          </text>
                        </g>
                      )}
                    </g>
                  </TooltipTrigger>
                  <TooltipContent className="bg-foreground text-background border-foreground">
                    <div className="max-w-xs">
                      <p className="font-medium text-background">{concept.title}</p>
                      <p className="text-sm text-background/80 mt-1">{concept.description}</p>
                      <div className="flex justify-between mt-2 text-xs text-background/70">
                        <span>Progress: {Math.round(concept.masteryLevel * 100)}%</span>
                        {concept.practiceAvailable && <Badge variant="outline" className="text-xs">Practice Available</Badge>}
                      </div>
                    </div>
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </TooltipProvider>
        </svg>
      </div>

      {/* Concept Details Sidebar */}
      {selectedConcept && (
        <div className="w-80 bg-card border-l border-border p-6 overflow-y-auto">
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-foreground">{selectedConcept.title}</h3>
                {selectedConcept.subtitle && (
                  <p className="text-sm text-muted-foreground">{selectedConcept.subtitle}</p>
                )}
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setSelectedConcept(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                ×
              </Button>
            </div>
            
            <p className="text-sm text-muted-foreground">{selectedConcept.description}</p>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Mastery Level</span>
                <Badge variant="outline">{Math.round(selectedConcept.masteryLevel * 100)}%</Badge>
              </div>
              
              {selectedConcept.forgettingRisk > 0.1 && (
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Forgetting Risk</span>
                  <Badge variant={selectedConcept.forgettingRisk > 0.4 ? "destructive" : "secondary"}>
                    {selectedConcept.forgettingRisk > 0.4 ? 'High' : 'Medium'}
                  </Badge>
                </div>
              )}
            </div>
            
            {selectedConcept.practiceAvailable && (
              <Button 
                onClick={() => navigate(`/practice/${selectedConcept.id}`)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                Start Practice Session
              </Button>
            )}
            
            {selectedConcept.type === 'central' && (
              <Button 
                onClick={() => navigate('/practice')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                <Brain className="w-4 h-4 mr-2" />
                Explore Practice Hub
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}