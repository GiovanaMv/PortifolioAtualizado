import styled from "styled-components";

interface FolderSectionProps {
  title: string;
  zIndex: number;
  top: number;
  bgColor: string;
  color: string;
  height?: string;
  onClick?: () => void;
  href?: string;
}

const FolderContainer = styled.div<{ $hasHover: boolean; $bgColor: string; $height: string }>`
  position: absolute;
  width: 220px;
  padding: 15px;
  border-radius: 20px;
  box-shadow: 1px 4px 14px 1px rgba(0, 0, 0, 0.14);
  background-color: ${({ $bgColor }) => $bgColor};
  height: ${({ $height }) => $height};
  color: ${({ color }) => color}; 
  transition: transform 0.3s ease;
  cursor: ${({ $hasHover }) => ($hasHover ? "pointer" : "default")};

  ${({ $hasHover }) =>
    $hasHover &&
    `
    &:hover {
      transform: translateY(-5px) rotate(-2deg);
      box-shadow: 0px 0px 7px rgba(0, 0, 0, 0.3);
    }

    &:nth-child(even):hover {
      transform: translateY(-5px) rotate(2deg);
    }
    
    `}
    @media (max-width: 768px) {
    width: 150px;
`;

export const FolderLink = styled.a<{ $bgColor: string; $height: string, $color: string }>`
  position: absolute;
  width: 220px;
  padding: 15px;
  border-radius: 20px;
  color: ${({ $color }) => $color};
  background-color: ${({ $bgColor }) => $bgColor};
  height: ${({ $height }) => $height};
  text-decoration: none;
  transition: transform 0.3s ease;

  &:hover {
      transform: translateY(-5px) rotate(-2deg);
      box-shadow: 0px 0px 7px rgba(0, 0, 0, 0.3);
    }

    &:nth-child(even):hover {
      transform: translateY(-5px) rotate(2deg);
    }
    
    @media (max-width: 768px) {
    width: 150px;
    }
`;

export const FolderSection = ({
  title,
  zIndex,
  top,
  bgColor,
  color,
  height,
  onClick,
  href
}: FolderSectionProps) => {
  return href ? (
    <FolderLink
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      $bgColor={bgColor}
      $color={color}
      $height={height || "auto"}
      style={{ zIndex, top }}
    >
      <h3>{title}</h3>
    </FolderLink>
  ) : (
    <FolderContainer
      onClick={onClick}
      $hasHover={!!onClick}
      $bgColor={bgColor}
      color={color}
      $height={height || "auto"}
      style={{ zIndex, top }}
    >
      <h3>{title}</h3>
    </FolderContainer>
  );
};

