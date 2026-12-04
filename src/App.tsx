import React, { useState } from "react";
import '@telegram-apps/telegram-ui/dist/styles.css';
import {
  AppRoot,
  Section,
  SegmentedControl,
  TabsList,
  Input,
  Select,
  Cell,
  Text,
} from '@telegram-apps/telegram-ui';

const STEEL_DENSITY: number = 7850;

// const REBAR_DIAMETERS =;

type MaterialType = 'rebar' | 'pipe';
type CalcMode = 'weight' | 'length';

export function App() {
  const [material, setMaterial] = useState<MaterialType>('rebar');
  const [mode, setMode] = useState<CalcMode>('weight');

  console.warn(STEEL_DENSITY);

  return (
    <AppRoot>
      <Section header="Калькулятор металла">
        <div style={{ padding: '12px 16px' }}>
          <SegmentedControl>
            <SegmentedControl.Item
              selected={material === 'rebar'}
              onClick={() => setMaterial('rebar')}
            >
              Арматура
            </SegmentedControl.Item>
            <SegmentedControl.Item
              selected={material === 'pipe'}
              onClick={() => setMaterial('pipe')}
            >
              Труба
            </SegmentedControl.Item>
          </SegmentedControl>
        </div>

        <TabsList>
          <TabsList.Item
            selected={mode === 'weight'}
            onClick={() => setMode('weight')}
          >
            Расчет веса
          </TabsList.Item>
          <TabsList.Item
            selected={mode === 'length'}
            onClick={() => setMode('length')}
          >
            Расчет длины
          </TabsList.Item>
        </TabsList>

        {material === 'rebar' ? (
          <Select
            header=""
            value=''
            onChange={(e) => console.warn(e)}>
              <option value="steel"></option>
              <option value="rebar"></option>
          </Select>
        ) : (
          <>
            <Input
              header="Внешний диаметр (мм)"
              type="number"
              inputMode="decimal"
              placeholder="Например: 57"
              value=''
              onChange={(e) => console.warn(e.target.value)}
            />
            <Input
              header="Толщина стенки (мм)"
              type="number"
              inputMode="decimal"
              placeholder="Например: 3.5"
              value=''
              onChange={(e) => console.warn(e.target.value)}
            />
          </>
        )}

        <Input
          header={mode === 'weight' ? 'Длина (м)' : 'Вес (кг)'}
          type="number"
          inputMode="decimal"
          placeholder={mode === 'weight' ? 'Введите метры' : 'Введите килограммы'}
          value=''
          onChange={(e) => console.warn(e.target.value)}
        />
      </Section>

      <Section header="Результат">
        <Cell
          after={
            <Text weight="1" style={{ fontSize: '20px', color: 'var(--tgui--link_color)' }}>
            </Text>
          }
        >
          {mode === 'weight' ? 'Общий вес' : 'Общая длина'}
        </Cell>
      </Section>
    </AppRoot>
  )
}