import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { Layout } from '../components/layout/Layout';
import { FilterSidebar } from '../components/layout/Sidebar';
import { GlassPanel, GlassCard } from '../components/ui/GlassPanel';
import { Tag } from '../components/ui/Tag';
import { useCRMStore } from '../store/useCRMStore';
import { Deal } from '../types';
import { DollarSign, Calendar, Clock } from 'lucide-react';

function DealCard({ deal, isDragging = false }: { deal: Deal; isDragging?: boolean }) {
  return (
    <GlassCard
      className={`kanban-card ${isDragging ? 'dragging' : ''}`}
      whileHover={!isDragging ? { y: -2, scale: 1.02 } : {}}
    >
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-slate-900 dark:text-slate-50 line-clamp-2">
          {deal.title}
        </h4>

        <div className="flex flex-wrap gap-1">
          {deal.tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-1">
            <DollarSign className="w-3 h-3" />
            <span className="font-medium">
              ${deal.estimatedValue.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{deal.daysInStage}d</span>
          </div>
        </div>

        {deal.expectedCloseDate && (
          <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
            <Calendar className="w-3 h-3" />
            <span>
              {new Date(deal.expectedCloseDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
        )}
      </div>
    </GlassCard>
  );
}

function DroppableColumn({
  stage,
  deals,
}: {
  stage: { id: string; name: string; color: string };
  deals: Deal[];
}) {
  return (
    <div className="flex-shrink-0 w-80">
      <GlassPanel className="p-4 h-full">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: stage.color }}
            />
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              {stage.name}
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-full bg-white/20">
              {deals.length}
            </span>
          </div>
        </div>

        <div className="space-y-3 min-h-[200px]">
          {deals.map((deal) => (
            <div key={deal.id} draggable data-deal-id={deal.id}>
              <DealCard deal={deal} />
            </div>
          ))}
        </div>
      </GlassPanel>
    </div>
  );
}

export function Pipeline() {
  const { pipeline, deals, moveDeal } = useCRMStore();
  const [activeDeal, setActiveDeal] = useState<Deal | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const dealId = event.active.id as string;
    const deal = deals.find((d) => d.id === dealId);
    if (deal) {
      setActiveDeal(deal);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const dealId = active.id as string;
      const newStageId = over.id as string;
      moveDeal(dealId, newStageId);
    }

    setActiveDeal(null);
  };

  const dealsByStage = pipeline.stages.reduce(
    (acc, stage) => {
      acc[stage.id] = deals.filter((deal) => deal.stageId === stage.id);
      return acc;
    },
    {} as Record<string, Deal[]>
  );

  return (
    <Layout sidebar={<FilterSidebar />}>
      <div className="space-y-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
            Pipeline
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Manage your deals through each stage
          </p>
        </motion.div>

        {/* Kanban Board */}
        <DndContext
          sensors={sensors}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="overflow-x-auto pb-6">
            <div className="flex gap-4 min-w-max">
              {pipeline.stages.map((stage) => (
                <DroppableColumn
                  key={stage.id}
                  stage={stage}
                  deals={dealsByStage[stage.id] || []}
                />
              ))}
            </div>
          </div>

          <DragOverlay>
            {activeDeal ? <DealCard deal={activeDeal} isDragging /> : null}
          </DragOverlay>
        </DndContext>
      </div>
    </Layout>
  );
}
