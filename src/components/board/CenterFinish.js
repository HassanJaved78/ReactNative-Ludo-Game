import React from 'react';
import Svg, { Polygon } from 'react-native-svg';

const C = {
  red: '#E00000',
  blue: '#073ACB',
  green: '#008D43',
  yellow: '#FFD000',
};

export default function CenterFinish() {
  return (
    <Svg
      width="100%"
      height="100%"
      viewBox="0 0 150 150"
      preserveAspectRatio="none"
    >
      <Polygon points="-1,-1 151,-1 75,76" fill={C.blue} />
      <Polygon points="151,-1 151,151 74,75" fill={C.yellow} />
      <Polygon points="151,151 -1,151 75,74" fill={C.green} />
      <Polygon points="-1,151 -1,-1 76,75" fill={C.red} />
    </Svg>
  );
}
