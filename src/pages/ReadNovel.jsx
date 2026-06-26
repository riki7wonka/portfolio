import React, { useContext, useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AppDataContext } from '../context/AppDataContext';
import HTMLFlipBook from 'react-pageflip';
import { Document, Page, pdfjs } from 'react-pdf';
import { ArrowRight, Loader } from 'lucide-react';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Setup pdf worker
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

const ReadNovel = () => {
  const { id } = useParams();
  const { novels, isLoading } = useContext(AppDataContext);
  const [novel, setNovel] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  
  useEffect(() => {
    if (!isLoading) {
      const foundNovel = novels.find(n => n.id === parseInt(id));
      setNovel(foundNovel);
      if (foundNovel && foundNovel.pdfData) {
        setPdfFile(foundNovel.pdfData);
      }
    }
  }, [id, novels, isLoading]);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  if (isLoading || !novel) {
    return (
      <div className="container flex-center" style={{ minHeight: '60vh' }}>
        <Loader size={48} className="animate-spin" color="var(--primary-main)" />
      </div>
    );
  }

  return (
    <div style={{ background: '#0f172a', minHeight: 'calc(100vh - 70px)', padding: '2rem 0' }}>
      <div className="container">
        <Link to="/novels" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'white', marginBottom: '2rem' }}>
          <ArrowRight size={20} />
          العودة للروايات
        </Link>
        
        <h2 style={{ color: 'white', textAlign: 'center', marginBottom: '2rem' }}>{novel.title}</h2>

        <div className="flex-center" style={{ width: '100%', overflowX: 'auto', padding: '1rem' }}>
          {pdfFile ? (
            <Document
              file={pdfFile}
              onLoadSuccess={onDocumentLoadSuccess}
              loading={<Loader size={48} color="white" />}
            >
              {numPages && (
                <HTMLFlipBook 
                  width={350} 
                  height={500} 
                  size="stretch"
                  minWidth={300}
                  maxWidth={500}
                  minHeight={400}
                  maxHeight={700}
                  maxShadowOpacity={0.5}
                  showCover={true}
                  mobileScrollSupport={true}
                  className="flipbook-container"
                >
                  {/* Cover Page */}
                  <div className="page page-cover" data-density="hard">
                    <img src={novel.coverImage} alt="Cover" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  
                  {/* PDF Pages */}
                  {Array.from(new Array(numPages), (el, index) => (
                    <div key={`page_${index + 1}`} className="page" style={{ background: 'white', overflow: 'hidden' }}>
                      <Page 
                        pageNumber={index + 1} 
                        width={350}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                      />
                      <div style={{ position: 'absolute', bottom: '10px', right: '0', left: '0', textAlign: 'center', fontSize: '12px', color: '#666' }}>
                        {index + 1}
                      </div>
                    </div>
                  ))}
                  
                  {/* Back Cover */}
                  <div className="page page-cover" data-density="hard" style={{ background: '#f8fafc', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <h3 style={{ color: 'var(--text-muted)' }}>النهاية</h3>
                  </div>
                </HTMLFlipBook>
              )}
            </Document>
          ) : (
            <p style={{ color: 'white' }}>ملف الرواية غير متوفر.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReadNovel;
