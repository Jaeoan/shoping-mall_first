import React from "react";
import styled from "styled-components";
import { useEffect, useState } from 'react';


export function uselike(){
  let [like, setLike] = useState(0)
  function addlike(){
    setLike((a) => { return a + 1 })
  }

  return [like,addlike];

}