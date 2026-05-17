import { useWindowScroll } from '@mantine/hooks';
import { IconArrowUp } from '@tabler/icons-react';
import { ActionIcon, Affix as AffixComponent, Transition } from '@mantine/core';

const Affix = () => {
  const [scroll, scrollTo] = useWindowScroll();

  return (
    <AffixComponent position={{ bottom: 20, right: 20 }}>
      <Transition transition="slide-up" mounted={scroll.y > 0}>
        {transitionStyles => (
          <ActionIcon style={transitionStyles} onClick={() => scrollTo({ y: 0 })} radius="xl" size="lg">
            <IconArrowUp size={16} />
          </ActionIcon>
        )}
      </Transition>
    </AffixComponent>
  );
};

export default Affix;
